import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../middleware/error.middleware';
import { authenticateJwt } from '../../middleware/auth.middleware';
import { requireRoles } from '../../middleware/rbac.guard';

const router = Router();

// GET /api/timetable
router.get('/', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { classId, sectionId, teacherId, dayOfWeek } = req.query;

    const where: any = {};
    if (classId) where.classId = classId as string;
    if (sectionId) where.sectionId = sectionId as string;
    if (teacherId) where.teacherId = teacherId as string;
    if (dayOfWeek) where.dayOfWeek = (dayOfWeek as string).toUpperCase();

    const timetable = await prisma.timetable.findMany({
      where,
      include: {
        class: true,
        section: true,
        subject: true,
        teacher: { include: { user: { select: { firstName: true, lastName: true } } } },
      },
      orderBy: [{ dayOfWeek: 'asc' }, { periodNo: 'asc' }],
    });

    res.json({ success: true, data: timetable });
  } catch (err) {
    next(err);
  }
});

// POST /api/timetable
router.post(
  '/',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { dayOfWeek, periodNo, startTime, endTime, classId, sectionId, subjectId, teacherId, roomNo } = req.body;

      const slot = await prisma.timetable.create({
        data: {
          dayOfWeek: dayOfWeek.toUpperCase(),
          periodNo: Number(periodNo),
          startTime,
          endTime,
          classId,
          sectionId,
          subjectId,
          teacherId,
          roomNo,
        },
        include: { class: true, section: true, subject: true },
      });

      res.status(201).json({ success: true, data: slot });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
