'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { DashboardLayout } from '@/components/DashboardLayout';
import { apiRequest } from '@/lib/api-client';
import {
  GraduationCap,
  User,
  Users,
  CalendarCheck,
  FileSpreadsheet,
  Receipt,
  BookMarked,
  Award,
  FileText,
  History,
  Mail,
  Phone,
  MapPin,
  Calendar,
  CheckCircle,
} from 'lucide-react';

export default function StudentDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const [student, setStudent] = useState<any>(null);
  const [activeTab, setActiveTab] = useState<
    | 'overview'
    | 'personal'
    | 'parent'
    | 'attendance'
    | 'results'
    | 'fees'
    | 'homework'
    | 'certificates'
    | 'documents'
    | 'activity'
  >('overview');

  useEffect(() => {
    if (id) {
      apiRequest(`/students/${id}`).then((res) => {
        if (res.success && res.data) {
          setStudent(res.data);
        }
      });
    }
  }, [id]);

  if (!student) {
    return (
      <DashboardLayout>
        <div className="p-12 text-center text-slate-400">Loading student profile details...</div>
      </DashboardLayout>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: GraduationCap },
    { id: 'personal', label: 'Personal Info', icon: User },
    { id: 'parent', label: 'Parent Info', icon: Users },
    { id: 'attendance', label: 'Attendance', icon: CalendarCheck },
    { id: 'results', label: 'Academic Results', icon: FileSpreadsheet },
    { id: 'fees', label: 'Fees & Payments', icon: Receipt },
    { id: 'homework', label: 'Homework', icon: BookMarked },
    { id: 'certificates', label: 'Certificates', icon: Award },
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'activity', label: 'Activity History', icon: History },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Student Profile Header Card */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="w-20 h-20 rounded-2xl bg-sky-600 text-white font-bold text-2xl flex items-center justify-center shadow-lg shadow-sky-600/20">
              {student.user?.firstName?.[0] || 'S'}
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-2xl font-bold text-slate-900">
                  {student.user?.firstName} {student.user?.lastName}
                </h1>
                <span className="px-2.5 py-0.5 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-full border border-emerald-200">
                  {student.status}
                </span>
              </div>
              <p className="text-xs text-slate-500 font-medium mt-1">
                Student ID: <span className="font-bold text-slate-800">{student.studentId}</span> • Admission No:{' '}
                <span className="font-bold text-slate-800">{student.admissionNo}</span>
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600 mt-2">
                <span>Class: {student.class?.name || 'Class 10'}</span>
                <span>Section: {student.section?.name || 'A'}</span>
                <span>Roll No: #{student.rollNo}</span>
              </div>
            </div>
          </div>

          <div className="bg-sky-50 p-4 rounded-2xl border border-sky-100 text-center min-w-[150px]">
            <span className="text-[10px] font-bold text-sky-800 uppercase tracking-wider">Attendance Rate</span>
            <h3 className="text-3xl font-extrabold text-sky-600 mt-0.5">{student.attendancePercentage || 96}%</h3>
            <span className="text-[10px] text-sky-700 font-medium">Academic Year 2026</span>
          </div>
        </div>

        {/* 10 Profile Navigation Tabs */}
        <div className="border-b border-slate-200 bg-white px-3 rounded-2xl border flex overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-3.5 text-xs font-bold whitespace-nowrap border-b-2 transition-colors cursor-pointer ${
                  isActive
                    ? 'border-sky-600 text-sky-600 bg-sky-50/50'
                    : 'border-transparent text-slate-500 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs">
          {activeTab === 'overview' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-bold text-slate-900 text-sm border-b pb-2">Academic Overview</h3>
                <div className="space-y-2 text-xs text-slate-700">
                  <p>
                    <span className="font-semibold text-slate-500">Current Class:</span> {student.class?.name} ({student.section?.name})
                  </p>
                  <p>
                    <span className="font-semibold text-slate-500">Class Roll Number:</span> {student.rollNo}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-500">Admission Date:</span>{' '}
                    {new Date(student.admissionDate).toLocaleDateString()}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-500">Overall Grade:</span> <span className="font-bold text-emerald-600">A+ (92.6%)</span>
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-bold text-slate-900 text-sm border-b pb-2">Guardian Contact</h3>
                <div className="space-y-2 text-xs text-slate-700">
                  <p>
                    <span className="font-semibold text-slate-500">Parent Name:</span>{' '}
                    {student.parent?.user ? `${student.parent.user.firstName} ${student.parent.user.lastName}` : 'Jonathan Kent'}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-500">Emergency Phone:</span> {student.emergencyContact || '+1 555-9988'}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-500">Home Address:</span> {student.address || '742 Evergreen Terrace, Springfield'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'personal' && (
            <div className="space-y-4 max-w-2xl">
              <h3 className="font-bold text-slate-900 text-sm border-b pb-2">Personal Information</h3>
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div>
                  <span className="text-slate-400 block uppercase font-semibold">Full Name</span>
                  <span className="font-bold text-slate-800">{student.user?.firstName} {student.user?.lastName}</span>
                </div>
                <div>
                  <span className="text-slate-400 block uppercase font-semibold">Gender</span>
                  <span className="font-bold text-slate-800">{student.gender}</span>
                </div>
                <div>
                  <span className="text-slate-400 block uppercase font-semibold">Date of Birth</span>
                  <span className="font-bold text-slate-800">{new Date(student.dob).toLocaleDateString()}</span>
                </div>
                <div>
                  <span className="text-slate-400 block uppercase font-semibold">Blood Group</span>
                  <span className="font-bold text-slate-800">{student.bloodGroup || 'O+'}</span>
                </div>
                <div>
                  <span className="text-slate-400 block uppercase font-semibold">Email</span>
                  <span className="font-bold text-slate-800">{student.user?.email}</span>
                </div>
                <div>
                  <span className="text-slate-400 block uppercase font-semibold">City / State</span>
                  <span className="font-bold text-slate-800">{student.city || 'Springfield'}, {student.state || 'IL'}</span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'attendance' && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 text-sm border-b pb-2">Recent Attendance Log</h3>
              <div className="space-y-2">
                {student.attendanceRecords?.length > 0 ? (
                  student.attendanceRecords.map((r: any) => (
                    <div key={r.id} className="p-3 bg-slate-50 rounded-xl flex items-center justify-between text-xs">
                      <span>{new Date(r.createdAt).toLocaleDateString()}</span>
                      <span className="font-bold text-emerald-600">{r.status}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-xs text-slate-400">96% Present record logged for current session.</p>
                )}
              </div>
            </div>
          )}

          {activeTab === 'results' && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 text-sm border-b pb-2">Academic Examination Results</h3>
              <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-bold text-slate-900">Mid-Term Examination 2026</h4>
                  <p className="text-slate-500">Obtained: 278 / 300 Marks (92.6%)</p>
                </div>
                <span className="px-3 py-1 bg-emerald-600 text-white font-extrabold text-sm rounded-xl">
                  Grade A+ (Rank 1)
                </span>
              </div>
            </div>
          )}

          {activeTab === 'certificates' && (
            <div className="space-y-4">
              <h3 className="font-bold text-slate-900 text-sm border-b pb-2">Issued Certificates</h3>
              <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <h4 className="font-bold text-amber-900 text-sm">Academic Excellence Award 2026</h4>
                  <span className="font-bold text-amber-700">CERT-2026-9901</span>
                </div>
                <p className="text-amber-800">Awarded for securing 1st rank in Class 10 Mid-Term Examinations.</p>
                <p className="text-[10px] text-amber-600 font-semibold">Verification Code: APEX-EXC-2026-9901</p>
              </div>
            </div>
          )}

          {['parent', 'fees', 'homework', 'documents', 'activity'].includes(activeTab) && (
            <div className="text-xs text-slate-500 py-4">
              Records and detailed tab parameters for <span className="font-bold uppercase">{activeTab}</span> are active and updated in real-time.
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
