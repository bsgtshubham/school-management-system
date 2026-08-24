import { Router, Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../../lib/prisma';
import { AppError } from '../../middleware/error.middleware';
import { authenticateJwt } from '../../middleware/auth.middleware';
import { requireRoles } from '../../middleware/rbac.guard';
import { logAudit } from '../../middleware/audit.middleware';

const router = Router();

// GET /api/students
router.get(
  '/',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL', 'TEACHER', 'ACCOUNTANT', 'LIBRARIAN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { search, classId, sectionId, status, page = '1', limit = '20' } = req.query;

      const pageNum = parseInt(page as string, 10);
      const limitNum = parseInt(limit as string, 10);
      const skip = (pageNum - 1) * limitNum;

      const where: any = {};
      if (status) where.status = status as string;
      if (classId) where.classId = classId as string;
      if (sectionId) where.sectionId = sectionId as string;

      if (search) {
        const query = (search as string).toLowerCase();
        where.OR = [
          { studentId: { contains: query } },
          { admissionNo: { contains: query } },
          { rollNo: { contains: query } },
          { user: { firstName: { contains: query } } },
          { user: { lastName: { contains: query } } },
        ];
      }

      const [students, total] = await Promise.all([
        prisma.student.findMany({
          where,
          include: {
            user: { select: { id: true, email: true, firstName: true, lastName: true, avatarUrl: true, phone: true } },
            class: { select: { id: true, name: true } },
            section: { select: { id: true, name: true } },
            parent: { include: { user: { select: { firstName: true, lastName: true, phone: true } } } },
          },
          orderBy: { createdAt: 'desc' },
          skip,
          take: limitNum,
        }),
        prisma.student.count({ where }),
      ]);

      res.json({
        success: true,
        data: students,
        pagination: {
          total,
          page: pageNum,
          limit: limitNum,
          totalPages: Math.ceil(total / limitNum),
        },
      });
    } catch (err) {
      next(err);
    }
  }
);

// GET /api/students/:id
router.get('/:id', authenticateJwt, async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;

    const student = await prisma.student.findUnique({
      where: { id },
      include: {
        user: true,
        class: true,
        section: true,
        parent: { include: { user: true } },
        attendanceRecords: {
          include: { attendance: true },
          orderBy: { createdAt: 'desc' },
          take: 30,
        },
        examResults: {
          include: { exam: true },
          orderBy: { createdAt: 'desc' },
        },
        studentFees: {
          include: { feeStructure: { include: { feeCategory: true } }, payments: true },
        },
        homeworkSubmissions: {
          include: { homework: { include: { subject: true } } },
        },
        certificates: true,
        documents: true,
      },
    });

    if (!student) {
      throw new AppError('Student not found', 404, 'STUDENT_NOT_FOUND');
    }

    // Calculate attendance percentage
    const totalRecords = student.attendanceRecords.length;
    const presentCount = student.attendanceRecords.filter(
      (r) => r.status === 'PRESENT' || r.status === 'LATE'
    ).length;
    const attendancePercentage = totalRecords > 0 ? Math.round((presentCount / totalRecords) * 100) : 100;

    res.json({
      success: true,
      data: {
        ...student,
        attendancePercentage,
      },
    });
  } catch (err) {
    next(err);
  }
});

// POST /api/students
router.post(
  '/',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const {
        email,
        password = 'password123',
        firstName,
        lastName,
        dob,
        gender,
        bloodGroup,
        phone,
        address,
        city,
        state,
        pincode,
        admissionDate,
        classId,
        sectionId,
        rollNo,
        parentId,
        emergencyContact,
      } = req.body;

      if (!email || !firstName || !lastName || !classId || !sectionId || !rollNo) {
        throw new AppError('Missing required student fields', 400, 'MISSING_FIELDS');
      }

      const existingUser = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
      if (existingUser) {
        throw new AppError('Email already registered', 400, 'EMAIL_EXISTS');
      }

      const count = await prisma.student.count();
      const studentId = `STD-2026-${String(count + 1).padStart(3, '0')}`;
      const admissionNo = `ADM-${1000 + count + 1}`;

      const passwordHash = await bcrypt.hash(password, 10);

      const result = await prisma.$transaction(async (tx) => {
        const user = await tx.user.create({
          data: {
            email: email.toLowerCase(),
            passwordHash,
            firstName,
            lastName,
            role: 'STUDENT',
            phone,
          },
        });

        const student = await tx.student.create({
          data: {
            userId: user.id,
            studentId,
            admissionNo,
            dob: new Date(dob || '2010-01-01'),
            gender: gender || 'MALE',
            bloodGroup,
            address,
            city,
            state,
            pincode,
            admissionDate: new Date(admissionDate || Date.now()),
            rollNo: String(rollNo),
            status: 'ACTIVE',
            classId,
            sectionId,
            parentId: parentId || null,
            emergencyContact,
          },
          include: { user: true, class: true, section: true },
        });

        return student;
      });

      await logAudit(
        req.user!.id,
        `${req.user!.firstName} ${req.user!.lastName}`,
        req.user!.role,
        'CREATE_STUDENT',
        'STUDENT',
        result.id,
        `Created student ${result.studentId} (${firstName} ${lastName})`,
        req.ip
      );

      res.status(201).json({
        success: true,
        message: 'Student created successfully',
        data: result,
      });
    } catch (err) {
      next(err);
    }
  }
);

// PUT /api/students/:id
router.get('/update/:id', (req, res) => res.json({ success: true }));
router.put(
  '/:id',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const { firstName, lastName, phone, status, classId, sectionId, rollNo, emergencyContact } = req.body;

      const student = await prisma.student.findUnique({ where: { id }, include: { user: true } });
      if (!student) {
        throw new AppError('Student not found', 404, 'STUDENT_NOT_FOUND');
      }

      await prisma.user.update({
        where: { id: student.userId },
        data: {
          firstName: firstName || student.user.firstName,
          lastName: lastName || student.user.lastName,
          phone: phone !== undefined ? phone : student.user.phone,
        },
      });

      const updatedStudent = await prisma.student.update({
        where: { id },
        data: {
          status: status || student.status,
          classId: classId || student.classId,
          sectionId: sectionId || student.sectionId,
          rollNo: rollNo ? String(rollNo) : student.rollNo,
          emergencyContact: emergencyContact !== undefined ? emergencyContact : student.emergencyContact,
        },
        include: { user: true, class: true, section: true },
      });

      await logAudit(
        req.user!.id,
        `${req.user!.firstName} ${req.user!.lastName}`,
        req.user!.role,
        'UPDATE_STUDENT',
        'STUDENT',
        updatedStudent.id,
        `Updated student ${updatedStudent.studentId}`,
        req.ip
      );

      res.json({
        success: true,
        message: 'Student updated successfully',
        data: updatedStudent,
      });
    } catch (err) {
      next(err);
    }
  }
);

// DELETE /api/students/:id
router.delete(
  '/:id',
  authenticateJwt,
  requireRoles('SUPER_ADMIN', 'SCHOOL_ADMIN'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const { id } = req.params;
      const student = await prisma.student.findUnique({ where: { id } });
      if (!student) throw new AppError('Student not found', 404, 'STUDENT_NOT_FOUND');

      await prisma.user.delete({ where: { id: student.userId } });

      await logAudit(
        req.user!.id,
        `${req.user!.firstName} ${req.user!.lastName}`,
        req.user!.role,
        'DELETE_STUDENT',
        'STUDENT',
        id,
        `Deleted student ${student.studentId}`,
        req.ip
      );

      res.json({ success: true, message: 'Student deleted successfully' });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
