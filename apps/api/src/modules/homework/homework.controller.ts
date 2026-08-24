import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../middleware/error.middleware';
import { authenticateJwt } from '../../middleware/auth.middleware';
import { requireRoles } from '../../middleware/rbac.guard';

const router = Router();

// GET /api/homework
router.get('/', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { classId, sectionId, teacherId } = req.query;

    const where: any = {};
    if (classId) where.classId = classId as string;
    if (sectionId) where.sectionId = sectionId as string;
    if (teacherId) where.teacherId = teacherId as string;

    const list = await prisma.homework.findMany({
      where,
      include: {
        class: true,
        section: true,
        subject: true,
        teacher: { include: { user: { select: { firstName: true, lastName: true } } } },
        submissions: { include: { student: { include: { user: true } } } },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: list });
  } catch (err) {
    next(err);
  }
});

// POST /api/homework
router.post(
  '/',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { title, description, dueDate, classId, sectionId, subjectId, teacherId } = req.body;

      if (!title || !classId || !sectionId || !subjectId) {
        throw new AppError('Title, classId, sectionId and subjectId required', 400, 'INVALID_INPUT');
      }

      // If teacher logged in, resolve teacherId
      let tId = teacherId;
      if (!tId && req.user!.role === 'TEACHER') {
        const tProfile = await prisma.teacher.findUnique({ where: { userId: req.user!.id } });
        if (tProfile) tId = tProfile.id;
      }

      const homework = await prisma.homework.create({
        data: {
          title,
          description,
          dueDate: new Date(dueDate || Date.now() + 7 * 24 * 60 * 60 * 1000),
          classId,
          sectionId,
          subjectId,
          teacherId: tId || (await prisma.teacher.findFirst())?.id || '',
        },
        include: { class: true, section: true, subject: true },
      });

      res.status(201).json({ success: true, data: homework });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/homework/submit
router.post('/submit', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { homeworkId, studentId, content, fileUrl } = req.body;

    const submission = await prisma.homeworkSubmission.create({
      data: {
        homeworkId,
        studentId,
        content,
        fileUrl,
        status: 'SUBMITTED',
      },
    });

    res.status(201).json({ success: true, message: 'Homework submitted', data: submission });
  } catch (err) {
    next(err);
  }
});

export default router;
