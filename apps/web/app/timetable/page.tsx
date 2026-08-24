'use client';

import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { apiRequest } from '@/lib/api-client';
import { Clock, Calendar } from 'lucide-react';

export default function TimetablePage() {
  const [timetable, setTimetable] = useState<any[]>([]);

  useEffect(() => {
    apiRequest('/timetable').then((res) => {
      if (res.success && res.data) setTimetable(res.data);
    });
  }, []);

  const days = ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY'];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Clock className="w-6 h-6 text-sky-600" />
            Class & Teacher Weekly Timetable
          </h1>
          <p className="text-xs text-slate-500 mt-1">Weekly schedule grid of periods, subjects, teachers, and rooms.</p>
        </div>

        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4 overflow-x-auto">
          <div className="min-w-[700px]">
            <div className="grid grid-cols-5 gap-3">
              {days.map((day) => (
                <div key={day} className="bg-slate-100 p-3 rounded-2xl text-center">
                  <h4 className="font-extrabold text-slate-800 text-xs tracking-wider">{day}</h4>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-5 gap-3 mt-3">
              {days.map((day) => {
                const daySlots = timetable.filter((t) => t.dayOfWeek === day);
                return (
                  <div key={day} className="space-y-2">
                    {daySlots.length > 0 ? (
                      daySlots.map((slot) => (
                        <div key={slot.id} className="p-3 bg-sky-50 border border-sky-100 rounded-2xl text-xs space-y-1">
                          <span className="font-bold text-sky-800 text-[10px] uppercase">
                            Period {slot.periodNo} ({slot.startTime})
                          </span>
                          <h5 className="font-bold text-slate-900">{slot.subject?.name || 'Mathematics'}</h5>
                          <p className="text-[11px] text-slate-500">Teacher: Marcus Wright</p>
                          <p className="text-[10px] font-semibold text-slate-400">Room: {slot.roomNo || '302'}</p>
                        </div>
                      ))
                    ) : (
                      <div className="p-4 bg-slate-50 rounded-2xl text-center text-slate-400 text-[11px]">
                        No class scheduled
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
