'use client';

import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { apiRequest } from '@/lib/api-client';
import { FileSpreadsheet, Plus, Printer, Award, CheckCircle } from 'lucide-react';

export default function ExamsPage() {
  const [exams, setExams] = useState<any[]>([]);
  const [students, setStudents] = useState<any[]>([]);
  const [showReportCard, setShowReportCard] = useState<any>(null);
  const [obtainedMarks, setObtainedMarks] = useState('278');
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    apiRequest('/exams').then((res) => {
      if (res.success && res.data) setExams(res.data);
    });
    apiRequest('/students').then((res) => {
      if (res.success && res.data) setStudents(res.data);
    });
  }, []);

  const handleEnterMarks = async (studentId: string, examId: string) => {
    const res = await apiRequest('/exams/results', {
      method: 'POST',
      body: JSON.stringify({
        examId,
        studentId,
        totalMarks: 300,
        obtainedMarks: Number(obtainedMarks),
      }),
    });

    if (res.success) {
      setSavedMsg('Marks entered & Grade calculated successfully!');
      setTimeout(() => setSavedMsg(''), 3000);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between no-print">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <FileSpreadsheet className="w-6 h-6 text-sky-600" />
              Examinations, Marks Entry & Report Cards
            </h1>
            <p className="text-xs text-slate-500 mt-1">Configure exams, record marks, and generate printable report cards.</p>
          </div>

          <button className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs rounded-xl shadow-md">
            + Schedule Exam
          </button>
        </div>

        {savedMsg && (
          <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold rounded-xl flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>{savedMsg}</span>
          </div>
        )}

        {/* Exams List & Marks Entry Grid */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4 no-print">
          <h3 className="font-bold text-slate-900 text-sm">Scheduled Exams</h3>
          {exams.map((exam) => (
            <div key={exam.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-100 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div>
                <span className="px-2.5 py-0.5 bg-sky-100 text-sky-800 font-bold text-[10px] rounded-md uppercase">
                  {exam.type}
                </span>
                <h4 className="font-bold text-slate-900 text-base mt-1">{exam.title}</h4>
                <p className="text-xs text-slate-500">
                  Dates: {new Date(exam.startDate).toLocaleDateString()} to {new Date(exam.endDate).toLocaleDateString()} • Class: {exam.class?.name || 'Class 10'}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setShowReportCard(students[0] || { firstName: 'Clark', lastName: 'Kent' })}
                  className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 shadow-sm"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Generate Report Card</span>
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Marks Entry Section */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4 no-print">
          <h3 className="font-bold text-slate-900 text-sm">Enter Student Marks (Mid-Term Exam)</h3>
          <div className="space-y-3">
            {students.map((st) => (
              <div key={st.id} className="p-3 bg-slate-50 rounded-xl flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-slate-900">{st.user?.firstName} {st.user?.lastName}</p>
                  <p className="text-slate-400">Roll #{st.rollNo} • ID: {st.studentId}</p>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    defaultValue="278"
                    onChange={(e) => setObtainedMarks(e.target.value)}
                    className="w-24 px-2 py-1 bg-white border border-slate-200 rounded-lg text-xs font-bold text-center"
                  />
                  <span className="text-slate-500 font-bold">/ 300</span>
                  <button
                    onClick={() => handleEnterMarks(st.id, exams[0]?.id || '')}
                    className="px-3 py-1 bg-sky-600 text-white font-bold text-xs rounded-lg shadow-xs"
                  >
                    Save Mark
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Printable Report Card Viewer */}
        {showReportCard && (
          <div className="bg-white p-8 rounded-3xl border-2 border-slate-900 shadow-2xl space-y-6 max-w-3xl mx-auto">
            <div className="flex items-center justify-between border-b-2 border-slate-900 pb-4">
              <div>
                <h2 className="text-2xl font-black text-slate-900">APEX INTERNATIONAL SCHOOL</h2>
                <p className="text-xs font-bold text-slate-600">ACADEMIC PERFORMANCE REPORT CARD</p>
                <p className="text-[11px] text-slate-500">Academic Year 2026-2027 • Class 10 Mid-Term</p>
              </div>
              <button
                onClick={() => window.print()}
                className="px-3 py-1.5 bg-slate-900 text-white font-bold text-xs rounded-lg flex items-center gap-1.5 no-print"
              >
                <Printer className="w-3.5 h-3.5" /> Print Report Card
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs font-semibold text-slate-800">
              <div>
                <p><span className="text-slate-500">Student Name:</span> Clark Kent</p>
                <p><span className="text-slate-500">Roll Number:</span> 101</p>
              </div>
              <div>
                <p><span className="text-slate-500">Student ID:</span> STD-2026-001</p>
                <p><span className="text-slate-500">Class & Section:</span> Class 10 - Section A</p>
              </div>
            </div>

            <table className="w-full border-collapse text-xs border border-slate-300">
              <thead>
                <tr className="bg-slate-100 font-bold border-b border-slate-300">
                  <th className="p-2 text-left">Subject</th>
                  <th className="p-2 text-center">Max Marks</th>
                  <th className="p-2 text-center">Obtained</th>
                  <th className="p-2 text-center">Grade</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-slate-200">
                  <td className="p-2 font-semibold">Mathematics</td>
                  <td className="p-2 text-center">100</td>
                  <td className="p-2 text-center font-bold text-emerald-700">95</td>
                  <td className="p-2 text-center font-bold">A+</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="p-2 font-semibold">English Literature</td>
                  <td className="p-2 text-center">100</td>
                  <td className="p-2 text-center font-bold text-emerald-700">91</td>
                  <td className="p-2 text-center font-bold">A+</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <td className="p-2 font-semibold">Physics & Chemistry</td>
                  <td className="p-2 text-center">100</td>
                  <td className="p-2 text-center font-bold text-emerald-700">92</td>
                  <td className="p-2 text-center font-bold">A+</td>
                </tr>
              </tbody>
            </table>

            <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center justify-between text-xs">
              <div>
                <p className="font-bold text-slate-900">Total Marks: 278 / 300 (92.6%)</p>
                <p className="text-emerald-700 font-semibold">Result Status: PASSED WITH DISTINCTION</p>
              </div>
              <span className="px-3 py-1 bg-emerald-600 text-white font-extrabold text-sm rounded-xl">
                Class Rank #1
              </span>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
