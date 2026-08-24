import { Request, Response, NextFunction } from 'express';
import { AppError } from './error.middleware';

export const requireRoles = (...allowedRoles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError('Unauthorized access', 401, 'UNAUTHORIZED'));
    }

    if (allowedRoles.includes('ALL') || allowedRoles.includes(req.user.role)) {
      return next();
    }

    return next(
      new AppError(
        `Forbidden: Role '${req.user.role}' does not have permission to perform this action.`,
        403,
        'FORBIDDEN'
      )
    );
  };
};
