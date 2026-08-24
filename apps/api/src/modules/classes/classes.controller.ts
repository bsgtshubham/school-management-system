import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../middleware/error.middleware';
import { authenticateJwt } from '../../middleware/auth.middleware';
import { requireRoles } from '../../middleware/rbac.guard';

const router = Router();

// GET /api/classes
router.get('/', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const classes = await prisma.class.findMany({
      include: {
        sections: true,
        subjects: true,
        classTeacher: { include: { user: { select: { firstName: true, lastName: true } } } },
        _count: { select: { students: true } },
      },
      orderBy: { name: 'asc' },
    });
    res.json({ success: true, data: classes });
  } catch (err) {
    next(err);
  }
});

// POST /api/classes
router.post(
  '/',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, code, classTeacherId } = req.body;
      if (!name || !code) throw new AppError('Name and code are required', 400, 'MISSING_FIELDS');

      const created = await prisma.class.create({
        data: { name, code, classTeacherId: classTeacherId || null },
        include: { sections: true, subjects: true },
      });

      res.status(201).json({ success: true, data: created });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/sections
router.post(
  '/sections',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, classId, capacity = 40 } = req.body;
      const section = await prisma.section.create({
        data: { name, classId, capacity: Number(capacity) },
      });
      res.status(201).json({ success: true, data: section });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/subjects
router.post(
  '/subjects',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, code, type = 'THEORY', classId } = req.body;
      const subject = await prisma.subject.create({
        data: { name, code, type, classId },
      });
      res.status(201).json({ success: true, data: subject });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
