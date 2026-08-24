export type UserRole =
  | 'SUPER_ADMIN'
  | 'SCHOOL_ADMIN'
  | 'PRINCIPAL'
  | 'TEACHER'
  | 'ACCOUNTANT'
  | 'LIBRARIAN'
  | 'STUDENT'
  | 'PARENT';

export type StudentStatus =
  | 'ACTIVE'
  | 'INACTIVE'
  | 'GRADUATED'
  | 'TRANSFERRED'
  | 'SUSPENDED';

export type AttendanceStatus =
  | 'PRESENT'
  | 'ABSENT'
  | 'LATE'
  | 'HALF_DAY'
  | 'LEAVE';

export type PaymentMethod =
  | 'CASH'
  | 'BANK_TRANSFER'
  | 'UPI'
  | 'CARD'
  | 'ONLINE';

export type PaymentStatus =
  | 'PAID'
  | 'PENDING'
  | 'PARTIAL'
  | 'OVERDUE';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  phone?: string;
  avatarUrl?: string;
  isActive: boolean;
  createdAt: string;
}

export interface Student {
  id: string;
  studentId: string;
  admissionNo: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  dob: string;
  gender: string;
  bloodGroup?: string;
  photoUrl?: string;
  phone?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  admissionDate: string;
  className: string;
  sectionName: string;
  rollNo: string;
  status: StudentStatus;
  parentId?: string;
  parentName?: string;
  emergencyContact?: string;
  attendancePercentage?: number;
}

export interface Teacher {
  id: string;
  employeeId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  qualification: string;
  experienceYears: number;
  subjects: string[];
  joiningDate: string;
  salary?: number;
  assignedClasses: string[];
  status: 'ACTIVE' | 'INACTIVE';
}

export interface AttendanceRecordDTO {
  studentId: string;
  status: AttendanceStatus;
  remarks?: string;
}

export interface ClassSectionDTO {
  id: string;
  name: string;
  code: string;
  sections: { id: string; name: string; capacity: number }[];
  subjects: { id: string; name: string; code: string }[];
}

export interface ExamResultDTO {
  studentId: string;
  studentName: string;
  rollNo: string;
  obtainedMarks: number;
  maxMarks: number;
  percentage: number;
  grade: string;
  pass: boolean;
}

export interface NoticeDTO {
  id: string;
  title: string;
  content: string;
  category: 'GENERAL' | 'EXAM' | 'HOLIDAY' | 'EMERGENCY' | 'CLASS';
  targetRole: string;
  publishedAt: string;
  expiresAt?: string;
  authorName: string;
}

export interface EventDTO {
  id: string;
  title: string;
  description: string;
  startDate: string;
  endDate: string;
  venue: string;
  organizer: string;
  bannerUrl?: string;
}

export interface CertificateDTO {
  id: string;
  certificateNumber: string;
  studentName: string;
  studentId: string;
  type: string;
  title: string;
  description: string;
  issueDate: string;
  issuedBy: string;
  verificationCode: string;
  pdfUrl?: string;
}

export interface AuditLogDTO {
  id: string;
  userName: string;
  userRole: string;
  action: string;
  entity: string;
  entityId?: string;
  timestamp: string;
  details?: string;
}
