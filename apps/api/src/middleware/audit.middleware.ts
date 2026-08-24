import { prisma } from '../lib/prisma';

export const logAudit = async (
  userId: string | undefined,
  userName: string,
  userRole: string,
  action: string,
  entity: string,
  entityId?: string,
  details?: string,
  ipAddress?: string
) => {
  try {
    await prisma.auditLog.create({
      data: {
        userId,
        userName,
        userRole,
        action,
        entity,
        entityId,
        details,
        ipAddress,
      },
    });
  } catch (err) {
    console.error('Failed to log audit:', err);
  }
};
