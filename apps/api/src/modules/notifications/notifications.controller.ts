import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { authenticateJwt } from '../../middleware/auth.middleware';

const router = Router();

// GET /api/notifications
router.get('/', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const list = await prisma.notifications.findMany({
      where: { userId: req.user!.id },
      orderBy: { createdAt: 'desc' },
      take: 20,
    });
    res.json({ success: true, data: list });
  } catch (err) {
    next(err);
  }
});

// PUT /api/notifications/read-all
router.put('/read-all', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    await prisma.notifications.updateMany({
      where: { userId: req.user!.id, isRead: false },
      data: { isRead: true },
    });
    res.json({ success: true, message: 'All notifications marked as read' });
  } catch (err) {
    next(err);
  }
});

export default router;
