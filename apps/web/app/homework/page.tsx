'use client';

import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { apiRequest } from '@/lib/api-client';
import { BookMarked, Plus, Calendar, FileText, CheckCircle2 } from 'lucide-react';

export default function HomeworkPage() {
  const [homeworkList, setHomeworkList] = useState<any[]>([]);

  useEffect(() => {
    apiRequest('/homework').then((res) => {
      if (res.success && res.data) setHomeworkList(res.data);
    });
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <BookMarked className="w-6 h-6 text-indigo-600" />
              Homework Assignments & Submissions
            </h1>
            <p className="text-xs text-slate-500 mt-1">Assign, track due dates, and monitor student submissions.</p>
          </div>

          <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-md">
            + Create Homework
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {homeworkList.map((hw) => (
            <div key={hw.id} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-3">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 bg-indigo-50 text-indigo-700 font-bold text-[10px] rounded-md border border-indigo-100 uppercase">
                  {hw.subject?.name || 'Mathematics'}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">
                  Due: {new Date(hw.dueDate).toLocaleDateString()}
                </span>
              </div>
              <h3 className="font-bold text-slate-900 text-base">{hw.title}</h3>
              <p className="text-xs text-slate-600">{hw.description}</p>
              <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                <span>Teacher: {hw.teacher?.user?.firstName || 'Marcus Wright'}</span>
                <span className="font-bold text-emerald-600">Submissions: {hw.submissions?.length || 1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
