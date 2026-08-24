# Apex School Management System (SMS) ERP

A production-ready, full-stack **School Management System (SMS)** built from scratch with Next.js 14, Tailwind CSS, Recharts, Express TypeScript, Prisma ORM, and SQLite / PostgreSQL.

---

## 🌟 Key Features

- **8 Role-Based Portals**: Tailored interfaces and RBAC security for Super Admin, School Admin, Principal, Teacher, Accountant, Librarian, Student, and Parent (with multi-child switcher).
- **Authentication & RBAC**: JWT access tokens, refresh token rotation, password hashing with bcrypt, and role guards.
- **Student Management**: Full CRUD with 10-tab student profiles (Overview, Info, Parents, Attendance, Exam Results, Fees, Homework, Certificates, Documents, Audit History).
- **Teacher & Staff Management**: Employee IDs, qualifications, assigned classes/subjects, and schedules.
- **Classes & Subjects**: Academic years, classes, sections, and subject allocations.
- **Attendance Engine**: Interactive daily class marking grid with auto-calculated percentage statistics.
- **Exams & Auto-Grading**: Schedule exams, enter marks, auto-compute percentages, grades (A+, A, B, C, D, F), pass/fail status, class rank, and printable report cards.
- **Fees & Payment Receipts**: Fee structures, student payment recording across payment methods (Cash, Card, UPI, Online, Bank Transfer), and printable official receipts.
- **Weekly Timetable Grid**: Visual schedule of periods, subjects, teachers, and rooms.
- **Homework Portal**: Assign homework, track due dates, and manage student submissions.
- **Notices & Events**: School notices, emergency announcements, and events calendar.
- **Public Certificate Verification**: Issue digital certificates with unique verification codes accessible via `/verify-certificate/[code]`.
- **System Audit Logs**: Audit trail recording user logins, payments, student creation, and grade entry.
- **Interactive OpenAPI / Swagger Docs**: Interactive API documentation at `/api/docs`.

---

## 🔑 Demo Login Accounts

All demo accounts use password: `password123`

- **Super Admin**: `superadmin@school.com`
- **School Admin**: `admin@school.com`
- **Principal**: `principal@school.com`
- **Teacher**: `teacher@school.com`
- **Accountant**: `accountant@school.com`
- **Librarian**: `librarian@school.com`
- **Student**: `student@school.com`
- **Parent**: `parent@school.com`

---

## 🚀 Quick Start Guide

```bash
# 1. Install dependencies
npm install

# 2. Push Prisma database schema & seed demo records
npm run db:push
npm run db:seed

# 3. Start development servers
npm run dev
```

- **Frontend Application**: [http://localhost:3000](http://localhost:3000)
- **Backend REST API**: [http://localhost:4000/api](http://localhost:4000/api)
- **Swagger Documentation**: [http://localhost:4000/api/docs](http://localhost:4000/api/docs)
- **Public Certificate Verification**: [http://localhost:3000/verify-certificate/APEX-EXC-2026-9901](http://localhost:3000/verify-certificate/APEX-EXC-2026-9901)
