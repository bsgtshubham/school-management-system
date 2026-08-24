'use client';

import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { DataTable, Column } from '@/components/DataTable';
import { apiRequest } from '@/lib/api-client';
import { Users, UserPlus } from 'lucide-react';

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<any[]>([]);

  useEffect(() => {
    apiRequest('/teachers').then((res) => {
      if (res.success && res.data) setTeachers(res.data);
    });
  }, []);

  const columns: Column<any>[] = [
    {
      header: 'Teacher Name',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 font-bold flex items-center justify-center text-xs">
            {row.user?.firstName?.[0] || 'T'}
          </div>
          <div>
            <p className="font-bold text-slate-900 text-xs">
              {row.user?.firstName} {row.user?.lastName}
            </p>
            <p className="text-[10px] text-slate-400">{row.employeeId}</p>
          </div>
        </div>
      ),
    },
    { header: 'Email', cell: (row) => row.user?.email },
    { header: 'Qualification', accessorKey: 'qualification' },
    { header: 'Experience', cell: (row) => `${row.experienceYears} Years` },
    { header: 'Salary', cell: (row) => `$${(row.salary || 65000).toLocaleString()}` },
    {
      header: 'Status',
      cell: (row) => (
        <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 font-bold text-[10px] rounded-full border border-emerald-200">
          {row.status}
        </span>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Users className="w-6 h-6 text-emerald-600" />
              Teacher & Staff Directory
            </h1>
            <p className="text-xs text-slate-500 mt-1">Manage teaching staff, assignments, and qualifications.</p>
          </div>

          <button className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl shadow-md shadow-emerald-600/30 flex items-center gap-2">
            <UserPlus className="w-4 h-4" />
            <span>Add Teacher</span>
          </button>
        </div>

        <DataTable columns={columns} data={teachers} searchPlaceholder="Search teacher name, employee ID..." />
      </div>
    </DashboardLayout>
  );
}
