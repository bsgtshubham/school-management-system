import { Router, Request, Response, NextFunction } from 'express';
import { prisma } from '../../lib/prisma';
import { authenticateJwt } from '../../middleware/auth.middleware';
import { requireRoles } from '../../middleware/rbac.guard';

const router = Router();

// GET /api/settings
router.get('/', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const school = await prisma.school.findFirst();
    const academicYears = await prisma.academicYear.findMany({ orderBy: { startDate: 'desc' } });

    res.json({
      success: true,
      data: {
        school,
        academicYears,
      },
    });
  } catch (err) {
    next(err);
  }
});

// PUT /api/settings/school
router.put(
  '/school',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { name, phone, email, website, principalName, address } = req.body;
      const school = await prisma.school.findFirst();

      let updated;
      if (school) {
        updated = await prisma.school.update({
          where: { id: school.id },
          data: { name, phone, email, website, principalName, address },
        });
      } else {
        updated = await prisma.school.create({
          data: { name, phone, email, website, principalName, address },
        });
      }

      res.json({ success: true, message: 'School settings updated', data: updated });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
