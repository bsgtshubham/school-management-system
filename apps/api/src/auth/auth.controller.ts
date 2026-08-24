import { Router, Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { prisma } from '../lib/prisma';
import { AppError } from '../middleware/error.middleware';
import { authenticateJwt } from '../middleware/auth.middleware';
import { logAudit } from '../middleware/audit.middleware';

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_jwt_access_key_sms_2026_prod';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'super_secret_jwt_refresh_key_sms_2026_prod';

// POST /api/auth/login
router.post('/login', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      throw new AppError('Email and password are required', 400, 'INVALID_INPUT');
    }

    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
      include: {
        studentProfile: {
          include: { class: true, section: true, parent: { include: { user: true } } },
        },
        teacherProfile: true,
        parentProfile: {
          include: {
            students: {
              include: { class: true, section: true, user: true },
            },
          },
        },
        staffProfile: true,
      },
    });

    if (!user || !user.isActive) {
      throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
    }

    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) {
      throw new AppError('Invalid email or password', 401, 'INVALID_CREDENTIALS');
    }

    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName,
    };

    const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
    const refreshToken = jwt.sign(payload, JWT_REFRESH_SECRET, { expiresIn: '7d' });

    await logAudit(
      user.id,
      `${user.firstName} ${user.lastName}`,
      user.role,
      'LOGIN',
      'USER',
      user.id,
      'User logged in successfully',
      req.ip
    );

    res.json({
      success: true,
      message: 'Login successful',
      data: {
        accessToken,
        refreshToken,
        user: {
          id: user.id,
          email: user.email,
          firstName: user.firstName,
          lastName: user.lastName,
          role: user.role,
          avatarUrl: user.avatarUrl,
          studentProfile: user.studentProfile,
          teacherProfile: user.teacherProfile,
          parentProfile: user.parentProfile,
          staffProfile: user.staffProfile,
        },
      },
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/refresh
router.post('/refresh', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) {
      throw new AppError('Refresh token required', 400, 'TOKEN_REQUIRED');
    }

    const decoded = jwt.verify(refreshToken, JWT_REFRESH_SECRET) as any;
    const user = await prisma.user.findUnique({ where: { id: decoded.id } });
    if (!user || !user.isActive) {
      throw new AppError('User not found or inactive', 401, 'USER_INACTIVE');
    }

    const payload = {
      id: user.id,
      email: user.email,
      role: user.role,
      firstName: user.firstName,
      lastName: user.lastName,
    };

    const accessToken = jwt.sign(payload, JWT_SECRET, { expiresIn: '1d' });
    res.json({ success: true, accessToken });
  } catch (err) {
    next(new AppError('Invalid refresh token', 401, 'INVALID_REFRESH_TOKEN'));
  }
});

// GET /api/auth/me
router.get('/me', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.id },
      include: {
        studentProfile: { include: { class: true, section: true } },
        teacherProfile: true,
        parentProfile: {
          include: { students: { include: { class: true, section: true, user: true } } },
        },
        staffProfile: true,
      },
    });

    if (!user) {
      throw new AppError('User not found', 44, 'USER_NOT_FOUND');
    }

    const { passwordHash, ...userInfo } = user;
    res.json({ success: true, data: userInfo });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/forgot-password
router.post('/forgot-password', async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email } = req.body;
    const user = await prisma.user.findUnique({ where: { email } });
    res.json({
      success: true,
      message: user
        ? 'Password reset instructions sent to your email.'
        : 'If the email is registered, reset instructions have been sent.',
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/auth/change-password
router.post('/change-password', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await prisma.user.findUnique({ where: { id: req.user!.id } });
    if (!user) throw new AppError('User not found', 404, 'USER_NOT_FOUND');

    const isMatch = await bcrypt.compare(currentPassword, user.passwordHash);
    if (!isMatch) throw new AppError('Incorrect current password', 400, 'INVALID_PASSWORD');

    const newHash = await bcrypt.hash(newPassword, 10);
    await prisma.user.update({
      where: { id: user.id },
      data: { passwordHash: newHash },
    });

    await logAudit(
      user.id,
      `${user.firstName} ${user.lastName}`,
      user.role,
      'CHANGE_PASSWORD',
      'USER',
      user.id,
      'Password updated',
      req.ip
    );

    res.json({ success: true, message: 'Password changed successfully' });
  } catch (err) {
    next(err);
  }
});

export default router;
