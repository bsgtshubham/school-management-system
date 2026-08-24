import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../middleware/error.middleware';
import { authenticateJwt } from '../../middleware/auth.middleware';
import { requireRoles } from '../../middleware/rbac.guard';
import { logAudit } from '../../middleware/audit.middleware';

const router = Router();

// PUBLIC ENDPOINT: Verify certificate by certificateNumber or verificationCode
router.get('/verify/:certificateNumber', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { certificateNumber } = req.params;

    const cert = await prisma.certificate.findFirst({
      where: {
        OR: [
          { certificateNumber: certificateNumber },
          { verificationCode: certificateNumber },
        ],
      },
      include: {
        student: {
          include: {
            user: { select: { firstName: true, lastName: true, email: true } },
            class: { select: { name: true } },
            section: { select: { name: true } },
          },
        },
      },
    });

    if (!cert) {
      return res.status(404).json({
        success: false,
        verified: false,
        message: 'Invalid certificate number or verification code. Certificate not found in system record.',
        errorCode: 'CERTIFICATE_NOT_FOUND',
      });
    }

    res.json({
      success: true,
      verified: true,
      message: 'Certificate successfully verified as genuine.',
      data: {
        certificateNumber: cert.certificateNumber,
        verificationCode: cert.verificationCode,
        title: cert.title,
        type: cert.type,
        description: cert.description,
        issueDate: cert.issueDate,
        issuedBy: cert.issuedBy,
        studentName: `${cert.student.user.firstName} ${cert.student.user.lastName}`,
        studentId: cert.student.studentId,
        className: `${cert.student.class.name} - ${cert.student.section.name}`,
        schoolName: 'Apex International School',
      },
    });
  } catch (err) {
    next(err);
  }
});

// GET /api/certificates (Authenticated list)
router.get('/', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { studentId } = req.query;
    const where: any = {};
    if (studentId) where.studentId = studentId as string;

    const certificates = await prisma.certificate.findMany({
      where,
      include: {
        student: { include: { user: { select: { firstName: true, lastName: true } }, class: true } },
      },
      orderBy: { issueDate: 'desc' },
    });

    res.json({ success: true, data: certificates });
  } catch (err) {
    next(err);
  }
});

// POST /api/certificates (Issue new certificate)
router.post(
  '/',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { studentId, type = 'ACHIEVEMENT', title, description, issuedBy } = req.body;
      if (!studentId || !title) throw new AppError('studentId and title required', 400, 'INVALID_INPUT');

      const count = await prisma.certificate.count();
      const certificateNumber = `CERT-2026-${String(count + 1001).padStart(4, '0')}`;
      const verificationCode = `APEX-${type.substring(0, 3)}-2026-${Math.floor(1000 + Math.random() * 9000)}`;

      const cert = await prisma.certificate.create({
        data: {
          certificateNumber,
          verificationCode,
          studentId,
          type,
          title,
          description: description || '',
          issuedBy: issuedBy || `${req.user!.firstName} ${req.user!.lastName}, ${req.user!.role}`,
        },
        include: { student: { include: { user: true } } },
      });

      await logAudit(
        req.user!.id,
        `${req.user!.firstName} ${req.user!.lastName}`,
        req.user!.role,
        'ISSUE_CERTIFICATE',
        'CERTIFICATE',
        cert.id,
        `Issued certificate ${cert.certificateNumber} to ${cert.student.user.firstName} ${cert.student.user.lastName}`,
        req.ip
      );

      res.status(201).json({ success: true, message: 'Certificate issued successfully', data: cert });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
