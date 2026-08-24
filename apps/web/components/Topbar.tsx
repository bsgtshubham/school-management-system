'use client';

import React, { useState } from 'react';
import { useAuth } from '@/lib/auth-context';
import { Menu, Search, Bell, LogOut, User, CheckCircle2, Award } from 'lucide-react';
import Link from 'next/link';

interface TopbarProps {
  onMenuClick?: () => void;
}

export const Topbar = ({ onMenuClick }: TopbarProps) => {
  const { user, logout, selectedChildId, setSelectedChildId } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);

  const parentChildren = user?.parentProfile?.students || [];

  return (
    <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-20 px-4 md:px-6 flex items-center justify-between shadow-xs">
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 md:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Global Search Bar */}
        <div className="relative hidden sm:block w-64 md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search students, teachers, classes..."
            className="w-full pl-9 pr-4 py-2 bg-slate-100/80 border border-transparent rounded-lg text-sm focus:outline-hidden focus:bg-white focus:border-sky-500 transition-all"
          />
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Parent Multi-Child Switcher */}
        {user?.role === 'PARENT' && parentChildren.length > 0 && (
          <div className="flex items-center gap-2 bg-sky-50 px-3 py-1.5 rounded-lg border border-sky-200">
            <span className="text-xs font-semibold text-sky-800 hidden lg:inline">Select Child:</span>
            <select
              value={selectedChildId}
              onChange={(e) => setSelectedChildId(e.target.value)}
              className="bg-transparent text-xs font-bold text-sky-900 focus:outline-hidden cursor-pointer"
            >
              {parentChildren.map((child: any) => (
                <option key={child.id} value={child.id}>
                  {child.user ? `${child.user.firstName} ${child.user.lastName}` : child.studentId} ({child.class?.name || 'Class 10'})
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Certificate Public Verification Button */}
        <Link
          href="/verify-certificate/APEX-EXC-2026-9901"
          className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 bg-amber-50 text-amber-700 text-xs font-semibold rounded-lg border border-amber-200 hover:bg-amber-100 transition-colors"
        >
          <Award className="w-3.5 h-3.5" />
          <span>Verify Certificate</span>
        </Link>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="p-2 text-slate-600 hover:bg-slate-100 rounded-lg relative"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white" />
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 bg-white border border-slate-200 rounded-xl shadow-xl p-4 z-50">
              <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                <h4 className="font-semibold text-sm text-slate-900">Notifications</h4>
                <span className="text-xs text-sky-600 font-medium cursor-pointer">Mark all read</span>
              </div>
              <div className="divide-y divide-slate-100 max-h-64 overflow-y-auto py-1">
                <div className="py-2.5 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-slate-800">Sports Meet Registration Open</p>
                    <span className="text-[10px] text-slate-400">10 mins ago</span>
                  </div>
                </div>
                <div className="py-2.5 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-sky-500 mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs font-medium text-slate-800">Parent-Teacher Meeting Notice</p>
                    <span className="text-[10px] text-slate-400">2 hours ago</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* User Profile Menu */}
        <div className="relative">
          <button
            onClick={() => setShowProfileMenu(!showProfileMenu)}
            className="flex items-center gap-2.5 p-1 rounded-lg hover:bg-slate-100"
          >
            <div className="w-8 h-8 rounded-full bg-sky-600 text-white font-bold flex items-center justify-center text-xs">
              {user?.firstName?.[0] || 'U'}
            </div>
            <span className="text-sm font-semibold text-slate-700 hidden sm:inline">
              {user?.firstName}
            </span>
          </button>

          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-48 bg-white border border-slate-200 rounded-xl shadow-xl py-1 z-50">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="text-xs font-bold text-slate-900">{user?.firstName} {user?.lastName}</p>
                <p className="text-[11px] text-slate-500 truncate">{user?.email}</p>
              </div>
              <Link
                href="/dashboard"
                onClick={() => setShowProfileMenu(false)}
                className="flex items-center gap-2 px-4 py-2 text-xs text-slate-700 hover:bg-slate-50"
              >
                <User className="w-4 h-4" />
                <span>My Profile</span>
              </Link>
              <button
                onClick={logout}
                className="w-full flex items-center gap-2 px-4 py-2 text-xs text-rose-600 hover:bg-rose-50 border-t border-slate-100 font-medium"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
