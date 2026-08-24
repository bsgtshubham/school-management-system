import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../middleware/error.middleware';
import { authenticateJwt } from '../../middleware/auth.middleware';
import { requireRoles } from '../../middleware/rbac.guard';

const router = Router();

// GET /api/events
router.get('/', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const events = await prisma.event.findMany({
      include: {
        _count: { select: { registrations: true } },
      },
      orderBy: { startDate: 'asc' },
    });
    res.json({ success: true, data: events });
  } catch (err) {
    next(err);
  }
});

// POST /api/events
router.post(
  '/',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { title, description, startDate, endDate, venue, organizer, targetAudience = 'ALL', bannerUrl } = req.body;
      if (!title || !startDate || !venue) throw new AppError('Title, startDate and venue required', 400, 'INVALID_INPUT');

      const event = await prisma.event.create({
        data: {
          title,
          description: description || '',
          startDate: new Date(startDate),
          endDate: new Date(endDate || startDate),
          venue,
          organizer: organizer || 'School Management',
          targetAudience,
          bannerUrl,
        },
      });

      res.status(201).json({ success: true, data: event });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
