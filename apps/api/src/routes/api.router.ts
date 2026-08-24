import { Router } from 'express';
import authController from '../auth/auth.controller';
import studentsController from '../modules/students/students.controller';
import teachersController from '../modules/teachers/teachers.controller';
import classesController from '../modules/classes/classes.controller';
import attendanceController from '../modules/attendance/attendance.controller';
import examsController from '../modules/exams/exams.controller';
import feesController from '../modules/fees/fees.controller';
import timetableController from '../modules/timetable/timetable.controller';
import homeworkController from '../modules/homework/homework.controller';
import noticesController from '../modules/notices/notices.controller';
import eventsController from '../modules/events/events.controller';
import certificatesController from '../modules/certificates/certificates.controller';
import notificationsController from '../modules/notifications/notifications.controller';
import reportsController from '../modules/reports/reports.controller';
import auditLogsController from '../modules/audit-logs/audit-logs.controller';
import settingsController from '../modules/settings/settings.controller';

const router = Router();

router.use('/auth', authController);
router.use('/students', studentsController);
router.use('/teachers', teachersController);
router.use('/classes', classesController);
router.use('/attendance', attendanceController);
router.use('/exams', examsController);
router.use('/fees', feesController);
router.use('/timetable', timetableController);
router.use('/homework', homeworkController);
router.use('/notices', noticesController);
router.use('/events', eventsController);
router.use('/certificates', certificatesController);
router.use('/notifications', notificationsController);
router.use('/reports', reportsController);
router.use('/audit-logs', auditLogsController);
router.use('/settings', settingsController);

export default router;
