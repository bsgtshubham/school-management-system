import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seed...');

  // Clean existing data
  await prisma.auditLog.deleteMany();
  await prisma.notifications.deleteMany();
  await prisma.document.deleteMany();
  await prisma.certificate.deleteMany();
  await prisma.eventRegistration.deleteMany();
  await prisma.event.deleteMany();
  await prisma.notice.deleteMany();
  await prisma.homeworkSubmission.deleteMany();
  await prisma.homework.deleteMany();
  await prisma.timetable.deleteMany();
  await prisma.receipt.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.studentFee.deleteMany();
  await prisma.feeStructure.deleteMany();
  await prisma.feeCategory.deleteMany();
  await prisma.examResult.deleteMany();
  await prisma.examSubject.deleteMany();
  await prisma.exam.deleteMany();
  await prisma.attendanceRecord.deleteMany();
  await prisma.attendance.deleteMany();
  await prisma.student.deleteMany();
  await prisma.parent.deleteMany();
  await prisma.teacher.deleteMany();
  await prisma.staff.deleteMany();
  await prisma.subject.deleteMany();
  await prisma.section.deleteMany();
  await prisma.class.deleteMany();
  await prisma.academicYear.deleteMany();
  await prisma.school.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash('password123', 10);

  // 1. Create School
  const school = await prisma.school.create({
    data: {
      name: 'Apex International School',
      logoUrl: 'https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=200&auto=format&fit=crop',
      address: '123 Education Boulevard, Tech City, ST 56001',
      phone: '+1 (555) 019-2834',
      email: 'info@apexschool.edu',
      website: 'https://apexschool.edu',
      principalName: 'Dr. Robert H. Vance',
    },
  });

  // 2. Academic Year
  await prisma.academicYear.create({
    data: {
      year: '2026-2027',
      startDate: new Date('2026-04-01'),
      endDate: new Date('2027-03-31'),
      isCurrent: true,
    },
  });

  // 3. Create Demo Users & Profiles for 8 Roles
  console.log('👤 Creating role users...');

  // Super Admin
  const superAdmin = await prisma.user.create({
    data: {
      email: 'superadmin@school.com',
      passwordHash,
      firstName: 'Alexander',
      lastName: 'Pierce',
      role: 'SUPER_ADMIN',
      phone: '+1 555-0101',
      avatarUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    },
  });

  // School Admin
  const schoolAdmin = await prisma.user.create({
    data: {
      email: 'admin@school.com',
      passwordHash,
      firstName: 'Sarah',
      lastName: 'Jenkins',
      role: 'SCHOOL_ADMIN',
      phone: '+1 555-0102',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    },
  });

  // Principal
  const principalUser = await prisma.user.create({
    data: {
      email: 'principal@school.com',
      passwordHash,
      firstName: 'Robert',
      lastName: 'Vance',
      role: 'PRINCIPAL',
      phone: '+1 555-0103',
      avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150',
    },
  });

  // Teacher 1
  const teacherUser1 = await prisma.user.create({
    data: {
      email: 'teacher@school.com',
      passwordHash,
      firstName: 'Marcus',
      lastName: 'Wright',
      role: 'TEACHER',
      phone: '+1 555-0104',
      avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150',
    },
  });

  const teacher1 = await prisma.teacher.create({
    data: {
      userId: teacherUser1.id,
      employeeId: 'EMP-T101',
      qualification: 'M.Sc. Mathematics, B.Ed.',
      experienceYears: 8,
      joiningDate: new Date('2018-08-15'),
      salary: 65000,
    },
  });

  // Teacher 2
  const teacherUser2 = await prisma.user.create({
    data: {
      email: 'teacher2@school.com',
      passwordHash,
      firstName: 'Emily',
      lastName: 'Watson',
      role: 'TEACHER',
      phone: '+1 555-0105',
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150',
    },
  });

  const teacher2 = await prisma.teacher.create({
    data: {
      userId: teacherUser2.id,
      employeeId: 'EMP-T102',
      qualification: 'M.A. English Literature',
      experienceYears: 6,
      joiningDate: new Date('2020-01-10'),
      salary: 58000,
    },
  });

  // Accountant
  const accountantUser = await prisma.user.create({
    data: {
      email: 'accountant@school.com',
      passwordHash,
      firstName: 'David',
      lastName: 'Miller',
      role: 'ACCOUNTANT',
      phone: '+1 555-0106',
      avatarUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150',
    },
  });

  await prisma.staff.create({
    data: {
      userId: accountantUser.id,
      employeeId: 'EMP-S201',
      department: 'Finance',
      designation: 'Head Accountant',
      joiningDate: new Date('2019-03-01'),
      salary: 60000,
    },
  });

  // Librarian
  const librarianUser = await prisma.user.create({
    data: {
      email: 'librarian@school.com',
      passwordHash,
      firstName: 'Clara',
      lastName: 'Oswald',
      role: 'LIBRARIAN',
      phone: '+1 555-0107',
      avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150',
    },
  });

  await prisma.staff.create({
    data: {
      userId: librarianUser.id,
      employeeId: 'EMP-S202',
      department: 'Library',
      designation: 'Chief Librarian',
      joiningDate: new Date('2021-06-15'),
      salary: 45000,
    },
  });

  // Parent
  const parentUser = await prisma.user.create({
    data: {
      email: 'parent@school.com',
      passwordHash,
      firstName: 'Jonathan',
      lastName: 'Kent',
      role: 'PARENT',
      phone: '+1 555-0108',
      avatarUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150',
    },
  });

  const parent = await prisma.parent.create({
    data: {
      userId: parentUser.id,
      occupation: 'Architect',
      address: '742 Evergreen Terrace',
      city: 'Springfield',
      state: 'IL',
      pincode: '62701',
      alternateNo: '+1 555-9988',
    },
  });

  // Student User
  const studentUser = await prisma.user.create({
    data: {
      email: 'student@school.com',
      passwordHash,
      firstName: 'Clark',
      lastName: 'Kent',
      role: 'STUDENT',
      phone: '+1 555-0109',
      avatarUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150',
    },
  });

  // 4. Create Classes, Sections & Subjects
  console.log('🏫 Creating classes & sections...');

  const class10 = await prisma.class.create({
    data: {
      name: 'Class 10',
      code: 'C10',
      classTeacherId: teacher1.id,
    },
  });

  const class9 = await prisma.class.create({
    data: {
      name: 'Class 9',
      code: 'C9',
      classTeacherId: teacher2.id,
    },
  });

  const sectionA10 = await prisma.section.create({
    data: { name: 'Section A', capacity: 40, classId: class10.id },
  });
  const sectionB10 = await prisma.section.create({
    data: { name: 'Section B', capacity: 40, classId: class10.id },
  });

  const sectionA9 = await prisma.section.create({
    data: { name: 'Section A', capacity: 40, classId: class9.id },
  });

  const mathSubject = await prisma.subject.create({
    data: { name: 'Mathematics', code: 'MATH10', type: 'THEORY', classId: class10.id },
  });

  const englishSubject = await prisma.subject.create({
    data: { name: 'English Literature', code: 'ENG10', type: 'THEORY', classId: class10.id },
  });

  const scienceSubject = await prisma.subject.create({
    data: { name: 'Physics & Chemistry', code: 'SCI10', type: 'PRACTICAL', classId: class10.id },
  });

  // 5. Create Students
  console.log('🎓 Creating student records...');

  const mainStudent = await prisma.student.create({
    data: {
      userId: studentUser.id,
      studentId: 'STD-2026-001',
      admissionNo: 'ADM-1001',
      dob: new Date('2010-05-14'),
      gender: 'MALE',
      bloodGroup: 'O+',
      address: '742 Evergreen Terrace',
      city: 'Springfield',
      state: 'IL',
      pincode: '62701',
      admissionDate: new Date('2020-04-01'),
      rollNo: '101',
      status: 'ACTIVE',
      emergencyContact: '+1 555-9988',
      parentId: parent.id,
      classId: class10.id,
      sectionId: sectionA10.id,
    },
  });

  // Additional Students
  const dummyStudents = [
    { name: 'Emma Watson', gender: 'FEMALE', roll: '102' },
    { name: 'Ethan Hunt', gender: 'MALE', roll: '103' },
    { name: 'Sophia Loren', gender: 'FEMALE', roll: '104' },
    { name: 'Liam Neeson', gender: 'MALE', roll: '105' },
  ];

  for (let i = 0; i < dummyStudents.length; i++) {
    const s = dummyStudents[i];
    const u = await prisma.user.create({
      data: {
        email: `student${i + 2}@school.com`,
        passwordHash,
        firstName: s.name.split(' ')[0],
        lastName: s.name.split(' ')[1],
        role: 'STUDENT',
      },
    });

    await prisma.student.create({
      data: {
        userId: u.id,
        studentId: `STD-2026-00${i + 2}`,
        admissionNo: `ADM-100${i + 2}`,
        dob: new Date('2010-08-20'),
        gender: s.gender,
        admissionDate: new Date('2021-04-01'),
        rollNo: s.roll,
        status: 'ACTIVE',
        classId: class10.id,
        sectionId: sectionA10.id,
      },
    });
  }

  // 6. Attendance Data
  console.log('📅 Seeding attendance records...');
  const attendanceDate = new Date();
  attendanceDate.setHours(0, 0, 0, 0);

  const attendance = await prisma.attendance.create({
    data: {
      date: attendanceDate,
      classId: class10.id,
      sectionId: sectionA10.id,
    },
  });

  await prisma.attendanceRecord.create({
    data: {
      attendanceId: attendance.id,
      studentId: mainStudent.id,
      status: 'PRESENT',
      remarks: 'On time',
    },
  });

  // 7. Exams & Results
  console.log('📝 Seeding exams & results...');
  const exam = await prisma.exam.create({
    data: {
      title: 'Mid-Term Examination 2026',
      type: 'HALF_YEARLY',
      startDate: new Date('2026-09-10'),
      endDate: new Date('2026-09-25'),
      classId: class10.id,
      isPublished: true,
    },
  });

  await prisma.examSubject.create({
    data: {
      examId: exam.id,
      subjectId: mathSubject.id,
      maxMarks: 100,
      passMarks: 33,
      examDate: new Date('2026-09-12'),
      roomNo: 'Hall A',
    },
  });

  await prisma.examResult.create({
    data: {
      examId: exam.id,
      studentId: mainStudent.id,
      totalMarks: 300,
      obtainedMarks: 278,
      percentage: 92.6,
      grade: 'A+',
      rank: 1,
      isPassed: true,
    },
  });

  // 8. Fees & Payments
  console.log('💰 Seeding fee categories & payments...');
  const tuitionCategory = await prisma.feeCategory.create({
    data: {
      name: 'Tuition Fee - Q1',
      description: 'First quarter academic tuition fee',
    },
  });

  const feeStructure = await prisma.feeStructure.create({
    data: {
      feeCategoryId: tuitionCategory.id,
      amount: 1500,
      dueDate: new Date('2026-05-31'),
      academicYear: '2026-2027',
    },
  });

  const studentFee = await prisma.studentFee.create({
    data: {
      studentId: mainStudent.id,
      feeStructureId: feeStructure.id,
      amount: 1500,
      discount: 100,
      fine: 0,
      netAmount: 1400,
      paidAmount: 1400,
      status: 'PAID',
    },
  });

  const payment = await prisma.payment.create({
    data: {
      studentFeeId: studentFee.id,
      amount: 1400,
      method: 'ONLINE',
      transactionId: 'TXN-9988776655',
      remarks: 'Paid via credit card portal',
    },
  });

  await prisma.receipt.create({
    data: {
      receiptNo: 'REC-2026-00891',
      paymentId: payment.id,
    },
  });

  // 9. Timetable
  console.log('⏰ Seeding timetable...');
  await prisma.timetable.create({
    data: {
      dayOfWeek: 'MONDAY',
      periodNo: 1,
      startTime: '08:30 AM',
      endTime: '09:15 AM',
      classId: class10.id,
      sectionId: sectionA10.id,
      subjectId: mathSubject.id,
      teacherId: teacher1.id,
      roomNo: 'Room 302',
    },
  });

  await prisma.timetable.create({
    data: {
      dayOfWeek: 'MONDAY',
      periodNo: 2,
      startTime: '09:15 AM',
      endTime: '10:00 AM',
      classId: class10.id,
      sectionId: sectionA10.id,
      subjectId: englishSubject.id,
      teacherId: teacher2.id,
      roomNo: 'Room 302',
    },
  });

  // 10. Homework
  console.log('📚 Seeding homework assignments...');
  const homework = await prisma.homework.create({
    data: {
      title: 'Quadratic Equations Practice Set',
      description: 'Complete exercises 4.1 to 4.3 from Chapter 4 of Math textbook.',
      dueDate: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
      classId: class10.id,
      sectionId: sectionA10.id,
      subjectId: mathSubject.id,
      teacherId: teacher1.id,
    },
  });

  await prisma.homeworkSubmission.create({
    data: {
      homeworkId: homework.id,
      studentId: mainStudent.id,
      content: 'Solved all problems on attached PDF.',
      status: 'SUBMITTED',
    },
  });

  // 11. Notices & Events
  console.log('📢 Seeding notices & events...');
  await prisma.notice.create({
    data: {
      title: 'Annual Sports Meet 2026 Registration Open',
      content: 'All students are invited to register for track and field events before September 1st.',
      category: 'GENERAL',
      targetRole: 'ALL',
      authorId: schoolAdmin.id,
    },
  });

  await prisma.notice.create({
    data: {
      title: 'Parent-Teacher Meeting Scheduled',
      content: 'The quarterly PTM will take place on Saturday, Sep 5, from 9:00 AM to 1:00 PM.',
      category: 'GENERAL',
      targetRole: 'PARENT',
      authorId: principalUser.id,
    },
  });

  await prisma.event.create({
    data: {
      title: 'Science & Innovation Fair 2026',
      description: 'Exhibition of student science projects and robotics innovations.',
      startDate: new Date('2026-09-28'),
      endDate: new Date('2026-09-29'),
      venue: 'Main Auditorium',
      organizer: 'Department of Science',
      targetAudience: 'ALL',
      bannerUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&auto=format&fit=crop',
    },
  });

  // 12. Certificates
  console.log('📜 Seeding certificates...');
  await prisma.certificate.create({
    data: {
      certificateNumber: 'CERT-2026-9901',
      studentId: mainStudent.id,
      type: 'ACHIEVEMENT',
      title: 'Academic Excellence Award 2026',
      description: 'Awarded for securing 1st rank in Class 10 Mid-Term Examinations.',
      issuedBy: 'Dr. Robert H. Vance, Principal',
      verificationCode: 'APEX-EXC-2026-9901',
    },
  });

  // 13. Audit Log
  await prisma.auditLog.create({
    data: {
      userId: superAdmin.id,
      userName: 'Alexander Pierce',
      userRole: 'SUPER_ADMIN',
      action: 'SYSTEM_INIT',
      entity: 'SYSTEM',
      details: 'System database seeded and configured successfully.',
    },
  });

  console.log('✅ Database seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
