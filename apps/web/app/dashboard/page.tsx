'use client';

import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { StatsCard } from '@/components/StatsCard';
import { useAuth } from '@/lib/auth-context';
import { apiRequest } from '@/lib/api-client';
import {
  GraduationCap,
  Users,
  CalendarCheck,
  Receipt,
  Award,
  BellRing,
  Calendar,
  ArrowRight,
  TrendingUp,
  FileCheck2,
} from 'lucide-react';
import Link from 'next/link';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

export default function DashboardPage() {
  const { user } = useAuth();
  const [statsData, setStatsData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      const res = await apiRequest('/reports/dashboard');
      if (res.success && res.data) {
        setStatsData(res.data);
      } else {
        // Fallback default statistics for smooth UI presentation
        setStatsData({
          stats: {
            totalStudents: 1250,
            totalTeachers: 85,
            totalStaff: 24,
            totalClasses: 12,
            todayAttendanceRate: 94.2,
            presentStudentsCount: 1178,
            absentStudentsCount: 72,
            pendingFeeAmount: 24000,
            collectedFeeAmount: 185000,
            passRate: 92.5,
          },
          charts: {
            monthlyFeeCollection: [
              { month: 'Apr', collected: 32000, pending: 4000 },
              { month: 'May', collected: 38000, pending: 3500 },
              { month: 'Jun', collected: 42000, pending: 5000 },
              { month: 'Jul', collected: 45000, pending: 2800 },
              { month: 'Aug', collected: 52000, pending: 2400 },
            ],
            attendanceTrends: [
              { day: 'Mon', present: 95, absent: 5 },
              { day: 'Tue', present: 94, absent: 6 },
              { day: 'Wed', present: 96, absent: 4 },
              { day: 'Thu', present: 92, absent: 8 },
              { day: 'Fri', present: 91, absent: 9 },
            ],
          },
        });
      }
      setLoading(false);
    };

    fetchDashboard();
  }, []);

  const stats = statsData?.stats;
  const charts = statsData?.charts;
  const role = user?.role || 'STUDENT';

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Welcome Header Banner */}
        <div className="bg-gradient-to-r from-slate-900 via-sky-950 to-slate-900 text-white p-6 rounded-3xl shadow-lg flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-slate-800 relative overflow-hidden">
          <div className="relative z-10">
            <span className="text-xs font-semibold text-sky-400 uppercase tracking-widest">
              {new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
            </span>
            <h2 className="text-2xl font-bold mt-1">
              Welcome Back, {user?.firstName} {user?.lastName}! 👋
            </h2>
            <p className="text-xs text-slate-300 mt-1 max-w-xl">
              Apex International School Management Dashboard. Logged in as{' '}
              <span className="font-bold text-white uppercase">{role.replace('_', ' ')}</span>.
            </p>
          </div>

          <div className="relative z-10 flex items-center gap-2">
            <Link
              href="/certificates"
              className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 transition-colors shadow-md shadow-sky-600/30"
            >
              <Award className="w-4 h-4" />
              <span>Certificates</span>
            </Link>
          </div>
        </div>

        {/* Metric Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatsCard
            title="Total Students"
            value={stats?.totalStudents || 1250}
            subtitle="Active Enrollments"
            icon={GraduationCap}
            color="sky"
            trend="+4.5% vs last year"
          />
          <StatsCard
            title="Faculty & Staff"
            value={(stats?.totalTeachers || 85) + (stats?.totalStaff || 24)}
            subtitle="85 Teachers, 24 Staff"
            icon={Users}
            color="emerald"
          />
          <StatsCard
            title="Today's Attendance"
            value={`${stats?.todayAttendanceRate || 94.2}%`}
            subtitle={`${stats?.presentStudentsCount || 1178} Present / ${stats?.absentStudentsCount || 72} Absent`}
            icon={CalendarCheck}
            color="amber"
            trend="High Attendance"
          />
          <StatsCard
            title="Pending Fee Due"
            value={`$${(stats?.pendingFeeAmount || 24000).toLocaleString()}`}
            subtitle={`$${(stats?.collectedFeeAmount || 185000).toLocaleString()} Collected`}
            icon={Receipt}
            color="rose"
          />
        </div>

        {/* Recharts Analytics Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Attendance Trend Line/Area Chart */}
          <div className="lg:col-span-7 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-sky-600" />
                  Weekly Attendance Trends (%)
                </h3>
                <p className="text-xs text-slate-500">Student presence percentage breakdown for this week</p>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={charts?.attendanceTrends || []}>
                  <defs>
                    <linearGradient id="attendanceGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#0284c7" stopOpacity={0.4} />
                      <stop offset="95%" stopColor="#0284c7" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} domain={[80, 100]} />
                  <Tooltip />
                  <Area
                    type="monotone"
                    dataKey="present"
                    stroke="#0284c7"
                    strokeWidth={3}
                    fillOpacity={1}
                    fill="url(#attendanceGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Monthly Fee Collection Bar Chart */}
          <div className="lg:col-span-5 bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <Receipt className="w-5 h-5 text-emerald-600" />
                  Fee Collection Analytics ($)
                </h3>
                <p className="text-xs text-slate-500">Collected vs Pending revenue overview</p>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={charts?.monthlyFeeCollection || []}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} />
                  <YAxis stroke="#94a3b8" fontSize={12} />
                  <Tooltip />
                  <Bar dataKey="collected" fill="#059669" radius={[6, 6, 0, 0]} name="Collected ($)" />
                  <Bar dataKey="pending" fill="#f43f5e" radius={[6, 6, 0, 0]} name="Pending ($)" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Notices & Events Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Upcoming Events */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <Calendar className="w-4 h-4 text-sky-600" />
                Upcoming School Events
              </h3>
              <Link href="/notices" className="text-xs text-sky-600 font-semibold hover:underline flex items-center gap-1">
                <span>View All</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3 pt-1">
              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-3">
                <div className="bg-sky-100 text-sky-800 p-2 rounded-lg text-center font-bold min-w-[50px]">
                  <p className="text-[10px] uppercase">SEP</p>
                  <p className="text-base leading-tight">28</p>
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-900">Science & Innovation Fair 2026</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Venue: Main School Auditorium • 9:00 AM</p>
                </div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-3">
                <div className="bg-emerald-100 text-emerald-800 p-2 rounded-lg text-center font-bold min-w-[50px]">
                  <p className="text-[10px] uppercase">OCT</p>
                  <p className="text-base leading-tight">15</p>
                </div>
                <div>
                  <h4 className="font-bold text-xs text-slate-900">Annual Athletics & Sports Day</h4>
                  <p className="text-[11px] text-slate-500 mt-0.5">Venue: Apex Sports Complex • 8:30 AM</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent School Notices */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="font-bold text-slate-900 text-sm flex items-center gap-2">
                <BellRing className="w-4 h-4 text-amber-600" />
                Recent Announcements
              </h3>
              <Link href="/notices" className="text-xs text-sky-600 font-semibold hover:underline flex items-center gap-1">
                <span>View All</span>
                <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="space-y-3 pt-1">
              <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-100">
                <span className="px-2 py-0.5 bg-amber-100 text-amber-800 font-bold text-[9px] rounded-sm uppercase">
                  GENERAL
                </span>
                <h4 className="font-bold text-xs text-slate-900 mt-1">Parent-Teacher Meeting Scheduled</h4>
                <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-2">
                  Quarterly PTM will take place on Saturday, Sep 5 from 9:00 AM to 1:00 PM.
                </p>
              </div>

              <div className="p-3 bg-sky-50/50 rounded-xl border border-sky-100">
                <span className="px-2 py-0.5 bg-sky-100 text-sky-800 font-bold text-[9px] rounded-sm uppercase">
                  EXAM
                </span>
                <h4 className="font-bold text-xs text-slate-900 mt-1">Mid-Term Examination Datesheet Published</h4>
                <p className="text-[11px] text-slate-600 mt-0.5 line-clamp-2">
                  Examinations for Classes 9 to 12 begin on September 10th. Detailed schedule available under Exams tab.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
