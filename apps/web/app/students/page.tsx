'use client';

import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { DataTable, Column } from '@/components/DataTable';
import { apiRequest } from '@/lib/api-client';
import Link from 'next/link';
import { UserPlus, Eye, Filter, GraduationCap, X } from 'lucide-react';

export default function StudentsPage() {
  const [students, setStudents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    dob: '2010-05-14',
    gender: 'MALE',
    classId: '',
    sectionId: '',
    rollNo: '106',
    phone: '+1 555-0199',
  });

  const [classes, setClasses] = useState<any[]>([]);

  const fetchStudents = async () => {
    setLoading(true);
    const res = await apiRequest('/students');
    if (res.success && res.data) {
      setStudents(res.data);
    }
    setLoading(false);
  };

  const fetchClasses = async () => {
    const res = await apiRequest('/classes');
    if (res.success && res.data) {
      setClasses(res.data);
      if (res.data.length > 0) {
        setFormData((prev) => ({
          ...prev,
          classId: res.data[0].id,
          sectionId: res.data[0].sections?.[0]?.id || '',
        }));
      }
    }
  };

  useEffect(() => {
    fetchStudents();
    fetchClasses();
  }, []);

  const handleCreateStudent = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await apiRequest('/students', {
      method: 'POST',
      body: JSON.stringify(formData),
    });

    if (res.success) {
      setShowAddModal(false);
      fetchStudents();
    } else {
      alert(res.message || 'Failed to create student');
    }
  };

  const columns: Column<any>[] = [
    {
      header: 'Student Info',
      cell: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-sky-100 text-sky-700 font-bold flex items-center justify-center text-xs">
            {row.user?.firstName?.[0] || 'S'}
          </div>
          <div>
            <p className="font-bold text-slate-900 text-xs">
              {row.user?.firstName} {row.user?.lastName}
            </p>
            <p className="text-[10px] text-slate-400">{row.studentId}</p>
          </div>
        </div>
      ),
    },
    { header: 'Admission No.', accessorKey: 'admissionNo' },
    {
      header: 'Class & Section',
      cell: (row) => (
        <span className="font-semibold text-slate-700">
          {row.class?.name || 'Class 10'} - {row.section?.name || 'A'}
        </span>
      ),
    },
    { header: 'Roll No.', accessorKey: 'rollNo' },
    {
      header: 'Parent Contact',
      cell: (row) => (
        <div>
          <p className="text-xs font-semibold text-slate-800">
            {row.parent?.user ? `${row.parent.user.firstName} ${row.parent.user.lastName}` : 'Jonathan Kent'}
          </p>
          <p className="text-[10px] text-slate-400">{row.parent?.user?.phone || row.emergencyContact || '+1 555-0108'}</p>
        </div>
      ),
    },
    {
      header: 'Status',
      cell: (row) => {
        const isAct = row.status === 'ACTIVE';
        return (
          <span
            className={`px-2.5 py-0.5 text-[10px] font-bold rounded-full ${
              isAct ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-600'
            }`}
          >
            {row.status}
          </span>
        );
      },
    },
    {
      header: 'Actions',
      cell: (row) => (
        <Link
          href={`/students/${row.id}`}
          className="px-2.5 py-1 bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200 text-xs font-semibold rounded-lg flex items-center gap-1 w-fit transition-colors"
        >
          <Eye className="w-3.5 h-3.5" />
          <span>Profile</span>
        </Link>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-sky-600" />
              Student Directory & Management
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Manage student admissions, profiles, roll numbers, and academic records.
            </p>
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2.5 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs rounded-xl shadow-md shadow-sky-600/30 flex items-center gap-2 transition-all cursor-pointer"
          >
            <UserPlus className="w-4 h-4" />
            <span>Add New Student</span>
          </button>
        </div>

        {/* Main Data Table */}
        <DataTable
          columns={columns}
          data={students}
          searchPlaceholder="Search student name, ID, roll no, admission no..."
        />

        {/* Add Student Modal Dialog */}
        {showAddModal && (
          <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 border border-slate-200">
              <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                <h3 className="font-bold text-slate-900 text-base">Create Student Record</h3>
                <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleCreateStudent} className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase">First Name</label>
                    <input
                      type="text"
                      required
                      value={formData.firstName}
                      onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                      placeholder="e.g. Clark"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-hidden focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase">Last Name</label>
                    <input
                      type="text"
                      required
                      value={formData.lastName}
                      onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                      placeholder="e.g. Kent"
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-hidden focus:border-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700 uppercase">Student Email</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="student@school.com"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-hidden focus:border-sky-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase">Class</label>
                    <select
                      value={formData.classId}
                      onChange={(e) => {
                        const selClass = classes.find((c) => c.id === e.target.value);
                        setFormData({
                          ...formData,
                          classId: e.target.value,
                          sectionId: selClass?.sections?.[0]?.id || '',
                        });
                      }}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-hidden focus:border-sky-500"
                    >
                      {classes.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 uppercase">Roll Number</label>
                    <input
                      type="text"
                      required
                      value={formData.rollNo}
                      onChange={(e) => setFormData({ ...formData, rollNo: e.target.value })}
                      className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-medium focus:outline-hidden focus:border-sky-500"
                    />
                  </div>
                </div>

                <div className="pt-3 flex justify-end gap-2 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
                    className="px-4 py-2 bg-slate-100 text-slate-700 font-semibold text-xs rounded-xl"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs rounded-xl shadow-md shadow-sky-600/30"
                  >
                    Save Student
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
