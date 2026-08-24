'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  UserCheck,
  BookOpen,
  CalendarCheck,
  FileSpreadsheet,
  Receipt,
  Clock,
  BookMarked,
  BellRing,
  Award,
  BarChart3,
  ShieldCheck,
  Settings,
  X,
  School,
} from 'lucide-react';

interface SidebarProps {
  mobileOpen?: boolean;
  setMobileOpen?: (open: boolean) => void;
}

export const Sidebar = ({ mobileOpen, setMobileOpen }: SidebarProps) => {
  const pathname = usePathname();
  const { user } = useAuth();
  const role = user?.role || 'STUDENT';

  const navItems = [
    { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard, roles: ['ALL'] },
    { label: 'Students', href: '/students', icon: GraduationCap, roles: ['SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL', 'TEACHER', 'ACCOUNTANT', 'LIBRARIAN'] },
    { label: 'Teachers', href: '/teachers', icon: Users, roles: ['SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL'] },
    { label: 'Parents', href: '/parents', icon: UserCheck, roles: ['SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL'] },
    { label: 'Classes & Subjects', href: '/classes', icon: BookOpen, roles: ['SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL', 'TEACHER'] },
    { label: 'Attendance', href: '/attendance', icon: CalendarCheck, roles: ['SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL', 'TEACHER', 'STUDENT', 'PARENT'] },
    { label: 'Exams & Results', href: '/exams', icon: FileSpreadsheet, roles: ['ALL'] },
    { label: 'Fees & Payments', href: '/fees', icon: Receipt, roles: ['SUPER_ADMIN', 'SCHOOL_ADMIN', 'ACCOUNTANT', 'STUDENT', 'PARENT'] },
    { label: 'Timetable', href: '/timetable', icon: Clock, roles: ['ALL'] },
    { label: 'Homework', href: '/homework', icon: BookMarked, roles: ['ALL'] },
    { label: 'Notices & Events', href: '/notices', icon: BellRing, roles: ['ALL'] },
    { label: 'Certificates', href: '/certificates', icon: Award, roles: ['ALL'] },
    { label: 'Reports', href: '/reports', icon: BarChart3, roles: ['SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL', 'ACCOUNTANT'] },
    { label: 'Audit Logs', href: '/audit-logs', icon: ShieldCheck, roles: ['SUPER_ADMIN', 'SCHOOL_ADMIN', 'PRINCIPAL'] },
    { label: 'Settings', href: '/settings', icon: Settings, roles: ['SUPER_ADMIN', 'SCHOOL_ADMIN'] },
  ];

  const filteredNav = navItems.filter((item) =>
    item.roles.includes('ALL') || item.roles.includes(role)
  );

  const sidebarContent = (
    <div className="flex flex-col h-full bg-slate-900 text-slate-200 w-64 border-r border-slate-800">
      {/* Brand Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="bg-sky-600 text-white p-2 rounded-xl">
            <School className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-white text-base leading-tight">Apex SMS</h1>
            <p className="text-xs text-slate-400 font-medium">School ERP Platform</p>
          </div>
        </div>
        {setMobileOpen && (
          <button
            onClick={() => setMobileOpen(false)}
            className="md:hidden text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        {filteredNav.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen && setMobileOpen(false)}
              className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-medium text-sm transition-colors ${
                isActive
                  ? 'bg-sky-600 text-white font-semibold'
                  : 'text-slate-400 hover:bg-slate-800/80 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>

      {/* User Info Badge Footer */}
      <div className="p-4 border-t border-slate-800 bg-slate-950/50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-sky-700 text-white font-bold flex items-center justify-center text-sm">
            {user?.firstName?.[0] || 'U'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">
              {user ? `${user.firstName} ${user.lastName}` : 'Guest User'}
            </p>
            <span className="inline-block px-2 py-0.5 text-[10px] font-bold rounded bg-slate-800 text-sky-400 tracking-wider">
              {role.replace('_', ' ')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Persistent Sidebar */}
      <div className="hidden md:block h-screen sticky top-0 z-30">{sidebarContent}</div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setMobileOpen && setMobileOpen(false)} />
          <div className="relative z-10">{sidebarContent}</div>
        </div>
      )}
    </>
  );
};
