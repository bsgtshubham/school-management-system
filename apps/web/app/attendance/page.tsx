'use client';

import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { apiRequest } from '@/lib/api-client';
import { CalendarCheck, Save, CheckCircle2, XCircle, Clock, AlertCircle } from 'lucide-react';

export default function AttendancePage() {
  const [classes, setClasses] = useState<any[]>([]);
  const [selectedClassId, setSelectedClassId] = useState('');
  const [selectedSectionId, setSelectedSectionId] = useState('');
  const [students, setStudents] = useState<any[]>([]);
  const [attendanceMap, setAttendanceMap] = useState<Record<string, string>>({});
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    apiRequest('/classes').then((res) => {
      if (res.success && res.data && res.data.length > 0) {
        setClasses(res.data);
        setSelectedClassId(res.data[0].id);
        setSelectedSectionId(res.data[0].sections?.[0]?.id || '');
      }
    });

    apiRequest('/students').then((res) => {
      if (res.success && res.data) {
        setStudents(res.data);
        const map: Record<string, string> = {};
        res.data.forEach((s: any) => {
          map[s.id] = 'PRESENT';
        });
        setAttendanceMap(map);
      }
    });
  }, []);

  const handleSaveAttendance = async () => {
    const records = Object.entries(attendanceMap).map(([studentId, status]) => ({
      studentId,
      status,
    }));

    const res = await apiRequest('/attendance', {
      method: 'POST',
      body: JSON.stringify({
        classId: selectedClassId,
        sectionId: selectedSectionId,
        date: new Date().toISOString(),
        records,
      }),
    });

    if (res.success) {
      setSavedMsg('Attendance saved successfully!');
      setTimeout(() => setSavedMsg(''), 3000);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <CalendarCheck className="w-6 h-6 text-amber-600" />
              Daily Class Attendance
            </h1>
            <p className="text-xs text-slate-500 mt-1">Mark present, absent, late, or leave status for students.</p>
          </div>

          <button
            onClick={handleSaveAttendance}
            className="px-5 py-2.5 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 cursor-pointer transition-all"
          >
            <Save className="w-4 h-4" />
            <span>Save Attendance</span>
          </button>
        </div>

        {savedMsg && (
          <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold rounded-xl flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>{savedMsg}</span>
          </div>
        )}

        {/* Filter Controls */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex flex-wrap gap-4 items-center">
          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Class</label>
            <select
              value={selectedClassId}
              onChange={(e) => setSelectedClassId(e.target.value)}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
            >
              {classes.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Date</label>
            <input
              type="date"
              defaultValue={new Date().toISOString().split('T')[0]}
              className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold"
            />
          </div>
        </div>

        {/* Attendance Marking Grid */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-100/70 text-slate-500 font-semibold uppercase tracking-wider border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Roll No</th>
                <th className="px-4 py-3">Student Name</th>
                <th className="px-4 py-3">Student ID</th>
                <th className="px-4 py-3 text-center">Status Selection</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
              {students.map((s) => {
                const currentStatus = attendanceMap[s.id] || 'PRESENT';
                return (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 font-bold text-slate-900">#{s.rollNo}</td>
                    <td className="px-4 py-3 font-bold text-slate-800">
                      {s.user?.firstName} {s.user?.lastName}
                    </td>
                    <td className="px-4 py-3 text-slate-500">{s.studentId}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1.5">
                        {['PRESENT', 'ABSENT', 'LATE', 'LEAVE'].map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => setAttendanceMap({ ...attendanceMap, [s.id]: st })}
                            className={`px-3 py-1 text-[11px] font-bold rounded-lg border transition-all cursor-pointer ${
                              currentStatus === st
                                ? st === 'PRESENT'
                                  ? 'bg-emerald-600 text-white border-emerald-600'
                                  : st === 'ABSENT'
                                  ? 'bg-rose-600 text-white border-rose-600'
                                  : st === 'LATE'
                                  ? 'bg-amber-500 text-white border-amber-500'
                                  : 'bg-indigo-600 text-white border-indigo-600'
                                : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                            }`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
