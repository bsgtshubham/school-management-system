'use client';

import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { apiRequest } from '@/lib/api-client';
import { BookOpen, Plus, Users, BookMarked } from 'lucide-react';

export default function ClassesPage() {
  const [classes, setClasses] = useState<any[]>([]);

  useEffect(() => {
    apiRequest('/classes').then((res) => {
      if (res.success && res.data) setClasses(res.data);
    });
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <BookOpen className="w-6 h-6 text-sky-600" />
              Classes, Sections & Subjects
            </h1>
            <p className="text-xs text-slate-500 mt-1">Configure academic structure, class teachers, and subject allocations.</p>
          </div>
          <button className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-1.5">
            <Plus className="w-4 h-4" /> Add Class
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((c) => (
            <div key={c.id} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">{c.name}</h3>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase">Code: {c.code}</span>
                </div>
                <span className="px-2.5 py-1 bg-sky-50 text-sky-700 font-bold text-xs rounded-lg border border-sky-100">
                  {c._count?.students || 40} Students
                </span>
              </div>

              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Sections:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {c.sections?.map((s: any) => (
                    <span key={s.id} className="px-2.5 py-1 bg-slate-100 font-bold text-xs text-slate-700 rounded-lg">
                      {s.name} (Cap: {s.capacity})
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block mb-1">
                  Assigned Subjects:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {c.subjects?.map((sub: any) => (
                    <span key={sub.id} className="px-2 py-0.5 bg-emerald-50 text-emerald-800 border border-emerald-200 font-semibold text-[10px] rounded-md">
                      {sub.name} ({sub.type})
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
