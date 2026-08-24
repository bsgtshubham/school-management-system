'use client';

import React from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { BarChart3, Download, Printer } from 'lucide-react';

export default function ReportsPage() {
  const reportsList = [
    { title: 'Student Enrollment Report', category: 'Academic', format: 'PDF / Excel' },
    { title: 'Monthly Attendance Summary', category: 'Attendance', format: 'PDF / CSV' },
    { title: 'Fee Collection & Dues Report', category: 'Financial', format: 'PDF / Excel' },
    { title: 'Exam Performance & Grade Summary', category: 'Examinations', format: 'PDF / CSV' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-sky-600" />
            System Analytics & Exportable Reports
          </h1>
          <p className="text-xs text-slate-500 mt-1">Generate comprehensive PDF and CSV reports for administrative review.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reportsList.map((r, i) => (
            <div key={i} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs flex items-center justify-between">
              <div>
                <span className="px-2 py-0.5 bg-sky-50 text-sky-700 font-bold text-[10px] rounded-md uppercase">
                  {r.category}
                </span>
                <h4 className="font-bold text-slate-900 text-sm mt-1">{r.title}</h4>
                <p className="text-[11px] text-slate-400">Supported format: {r.format}</p>
              </div>

              <button
                onClick={() => alert(`Downloading ${r.title}...`)}
                className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" /> Export
              </button>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
