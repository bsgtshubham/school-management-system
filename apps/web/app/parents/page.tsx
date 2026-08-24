'use client';

import React from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { UserCheck } from 'lucide-react';

export default function ParentsPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-sky-600" />
            Parent & Guardian Portal Management
          </h1>
          <p className="text-xs text-slate-500 mt-1">Manage linked parent accounts and emergency contact information.</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-between text-xs">
            <div>
              <h4 className="font-bold text-slate-900">Jonathan Kent</h4>
              <p className="text-slate-500">Children: Clark Kent (Class 10 - Section A)</p>
            </div>
            <div className="text-right">
              <p className="font-semibold text-slate-800">+1 555-0108</p>
              <p className="text-slate-400">parent@school.com</p>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
