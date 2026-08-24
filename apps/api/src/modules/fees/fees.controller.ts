import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../middleware/error.middleware';
import { authenticateJwt } from '../../middleware/auth.middleware';
import { requireRoles } from '../../middleware/rbac.guard';
import { logAudit } from '../../middleware/audit.middleware';

const router = Router();

// GET /api/fees
router.get('/', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const categories = await prisma.feeCategory.findMany({
      include: { feeStructures: true },
      orderBy: { createdAt: 'desc' },
    });

    const pendingFees = await prisma.studentFee.findMany({
      include: {
        student: { include: { user: true, class: true, section: true } },
        feeStructure: { include: { feeCategory: true } },
        payments: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: { categories, studentFees: pendingFees } });
  } catch (err) {
    next(err);
  }
});

// POST /api/fees/category
router.post(
  '/category',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN', 'ACCOUNTANT'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, description } = req.body;
      if (!name) throw new AppError('Fee category name required', 400, 'INVALID_INPUT');

      const category = await prisma.feeCategory.create({ data: { name, description } });
      res.status(201).json({ success: true, data: category });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/fees/assign (Assign fee structure to student)
router.post(
  '/assign',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN', 'ACCOUNTANT'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { studentId, feeStructureId, amount, discount = 0, fine = 0 } = req.body;
      const netAmount = Number(amount) - Number(discount) + Number(fine);

      const fee = await prisma.studentFee.create({
        data: {
          studentId,
          feeStructureId,
          amount: Number(amount),
          discount: Number(discount),
          fine: Number(fine),
          netAmount,
          paidAmount: 0,
          status: 'PENDING',
        },
        include: { student: { include: { user: true } }, feeStructure: { include: { feeCategory: true } } },
      });

      res.status(201).json({ success: true, data: fee });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/payments (Record payment & generate receipt)
router.post(
  '/payments',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN', 'ACCOUNTANT'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { studentFeeId, amount, method = 'CASH', transactionId, remarks } = req.body;
      if (!studentFeeId || !amount) throw new AppError('studentFeeId and amount required', 400, 'INVALID_INPUT');

      const studentFee = await prisma.studentFee.findUnique({ where: { id: studentFeeId } });
      if (!studentFee) throw new AppError('Student fee record not found', 404, 'FEE_NOT_FOUND');

      const payAmount = Number(amount);
      const newPaidAmount = studentFee.paidAmount + payAmount;
      const newStatus = newPaidAmount >= studentFee.netAmount ? 'PAID' : 'PARTIAL';

      const result = await prisma.$transaction(async (tx) => {
        await tx.studentFee.update({
          where: { id: studentFeeId },
          data: { paidAmount: newPaidAmount, status: newStatus },
        });

        const payment = await tx.payment.create({
          data: {
            studentFeeId,
            amount: payAmount,
            method,
            transactionId: transactionId || `TXN-${Date.now()}`,
            remarks,
          },
        });

        const receiptCount = await tx.receipt.count();
        const receiptNo = `REC-2026-${String(receiptCount + 1001).padStart(5, '0')}`;

        const receipt = await tx.receipt.create({
          data: { receiptNo, paymentId: payment.id },
          include: { payment: { include: { studentFee: { include: { student: { include: { user: true } } } } } } },
        });

        return receipt;
      });

      await logAudit(
        req.user!.id,
        `${req.user!.firstName} ${req.user!.lastName}`,
        req.user!.role,
        'RECORD_PAYMENT',
        'PAYMENT',
        result.paymentId,
        `Recorded fee payment of $${payAmount}. Receipt: ${result.receiptNo}`,
        req.ip
      );

      res.status(201).json({
        success: true,
        message: 'Payment recorded and receipt generated successfully',
        data: result,
      });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
