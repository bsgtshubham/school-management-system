import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../middleware/error.middleware';
import { authenticateJwt } from '../../middleware/auth.middleware';
import { requireRoles } from '../../middleware/rbac.guard';
import { logAudit } from '../../middleware/audit.middleware';

const router = Router();

function calculateGrade(percentage: number): { grade: string; isPassed: boolean } {
  if (percentage >= 90) return { grade: 'A+', isPassed: true };
  if (percentage >= 80) return { grade: 'A', isPassed: true };
  if (percentage >= 70) return { grade: 'B', isPassed: true };
  if (percentage >= 60) return { grade: 'C', isPassed: true };
  if (percentage >= 40) return { grade: 'D', isPassed: true };
  return { grade: 'F', isPassed: false };
}

// GET /api/exams
router.get('/', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const exams = await prisma.exam.findMany({
      include: {
        class: true,
        examSubjects: { include: { subject: true } },
        _count: { select: { examResults: true } },
      },
      orderBy: { startDate: 'desc' },
    });
    res.json({ success: true, data: exams });
  } catch (err) {
    next(err);
  }
});

// POST /api/exams
router.post(
  '/',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { title, type, startDate, endDate, classId } = req.body;
      if (!title || !type || !classId) throw new AppError('Title, type and classId required', 400, 'INVALID_INPUT');

      const exam = await prisma.exam.create({
        data: {
          title,
          type,
          startDate: new Date(startDate || Date.now()),
          endDate: new Date(endDate || Date.now()),
          classId,
        },
        include: { class: true },
      });

      res.status(201).json({ success: true, data: exam });
    } catch (err) {
      next(err);
    }
  }
);

// POST /api/exams/results (Enter marks for students & auto-grade)
router.post(
  '/results',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN', 'TEACHER'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { examId, studentId, totalMarks = 100, obtainedMarks } = req.body;

      if (!examId || !studentId || obtainedMarks === undefined) {
        throw new AppError('examId, studentId and obtainedMarks required', 400, 'INVALID_INPUT');
      }

      const total = Number(totalMarks);
      const obtained = Number(obtainedMarks);
      const percentage = Math.round((obtained / total) * 1000) / 10;
      const { grade, isPassed } = calculateGrade(percentage);

      const existing = await prisma.examResult.findFirst({
        where: { examId, studentId },
      });

      let result;
      if (existing) {
        result = await prisma.examResult.update({
          where: { id: existing.id },
          data: { totalMarks: total, obtainedMarks: obtained, percentage, grade, isPassed },
        });
      } else {
        result = await prisma.examResult.create({
          data: { examId, studentId, totalMarks: total, obtainedMarks: obtained, percentage, grade, isPassed },
        });
      }

      await logAudit(
        req.user!.id,
        `${req.user!.firstName} ${req.user!.lastName}`,
        req.user!.role,
        'ENTER_RESULT',
        'EXAM_RESULT',
        result.id,
        `Entered exam result for student ${studentId}: ${obtained}/${total} (${grade})`,
        req.ip
      );

      res.json({ success: true, message: 'Result recorded successfully', data: result });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/exams/results/student/:studentId
router.get('/results/student/:studentId', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { studentId } = req.params;
    const results = await prisma.examResult.findMany({
      where: { studentId },
      include: {
        exam: {
          include: { class: true, examSubjects: { include: { subject: true } } },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({ success: true, data: results });
  } catch (err) {
    next(err);
  }
});

export default router;
