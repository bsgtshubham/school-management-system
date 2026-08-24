import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../middleware/error.middleware';
import { authenticateJwt } from '../../middleware/auth.middleware';
import { requireRoles } from '../../middleware/rbac.guard';

const router = Router();

// GET /api/notices
router.get('/', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const notices = await prisma.notice.findMany({
      include: {
        author: { select: { firstName: true, lastName: true, role: true } },
      },
      orderBy: { publishedAt: 'desc' },
    });
    res.json({ success: true, data: notices });
  } catch (err) {
    next(err);
  }
});

// POST /api/notices
router.post(
  '/',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL', 'TEACHER'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { title, content, category = 'GENERAL', targetRole = 'ALL', expiresAt } = req.body;
      if (!title || !content) throw new AppError('Title and content required', 400, 'INVALID_INPUT');

      const notice = await prisma.notice.create({
        data: {
          title,
          content,
          category,
          targetRole,
          expiresAt: expiresAt ? new Date(expiresAt) : null,
          authorId: req.user!.id,
        },
        include: { author: { select: { firstName: true, lastName: true } } },
      });

      res.status(201).json({ success: true, data: notice });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
