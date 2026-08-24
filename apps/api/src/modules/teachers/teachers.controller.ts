import { Router, Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../middleware/error.middleware';
import { authenticateJwt } from '../../middleware/auth.middleware';
import { requireRoles } from '../../middleware/rbac.guard';
import { logAudit } from '../../middleware/audit.middleware';

const router = Router();

// GET /api/teachers
router.get('/', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const teachers = await prisma.teacher.findMany({
      include: {
        user: { select: { id: true, email: true, firstName: true, lastName: true, phone: true, avatarUrl: true } },
        classTeachers: { select: { id: true, name: true, code: true } },
        timetables: {
          include: { class: true, section: true, subject: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: teachers });
  } catch (err) {
    next(err);
  }
});

// GET /api/teachers/:id
router.get('/:id', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const teacher = await prisma.teacher.findUnique({
      where: { id },
      include: {
        user: true,
        classTeachers: { include: { sections: true, subjects: true } },
        timetables: { include: { class: true, section: true, subject: true } },
        homeworks: { include: { class: true, section: true, subject: true } },
      },
    });

    if (!teacher) throw new AppError('Teacher not found', 404, 'TEACHER_NOT_FOUND');

    res.json({ success: true, data: teacher });
  } catch (err) {
    next(err);
  }
});

// POST /api/teachers
router.post(
  '/',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { email, password = 'password123', firstName, lastName, phone, qualification, experienceYears, salary, joiningDate } = req.body;

      if (!email || !firstName || !lastName || !qualification) {
        throw new AppError('Missing required teacher fields', 400, 'MISSING_FIELDS');
      }

      const existing = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
      if (existing) throw new AppError('Email already registered', 400, 'EMAIL_EXISTS');

      const count = await prisma.teacher.count();
      const employeeId = `EMP-T${100 + count + 1}`;
      const passwordHash = await bcrypt.hash(password, 10);

      const teacher = await prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
          data: {
            email: email.toLowerCase(),
            passwordHash,
            firstName,
            lastName,
            role: 'TEACHER',
            phone,
          },
        });

        return tx.teacher.create({
          data: {
            userId: user.id,
            employeeId,
            qualification,
            experienceYears: Number(experienceYears || 0),
            salary: salary ? Number(salary) : null,
            joiningDate: new Date(joiningDate || Date.now()),
          },
          include: { user: true },
        });
      });

      await logAudit(
        req.user!.id,
        `${req.user!.firstName} ${req.user!.lastName}`,
        req.user!.role,
        'CREATE_TEACHER',
        'TEACHER',
        teacher.id,
        `Created teacher ${employeeId} (${firstName} ${lastName})`,
        req.ip
      );

      res.status(201).json({ success: true, data: teacher });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
