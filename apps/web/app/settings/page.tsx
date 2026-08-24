'use client';

import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { apiRequest } from '@/lib/api-client';
import { Settings, Save, School, CheckCircle } from 'lucide-react';

export default function SettingsPage() {
  const [schoolInfo, setSchoolInfo] = useState({
    name: 'Apex International School',
    principalName: 'Dr. Robert H. Vance',
    phone: '+1 (555) 019-2834',
    email: 'info@apexschool.edu',
    website: 'https://apexschool.edu',
    address: '123 Education Boulevard, Tech City, ST 56001',
  });
  const [savedMsg, setSavedMsg] = useState('');

  useEffect(() => {
    apiRequest('/settings').then((res) => {
      if (res.success && res.data?.school) setSchoolInfo(res.data.school);
    });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await apiRequest('/settings/school', {
      method: 'PUT',
      body: JSON.stringify(schoolInfo),
    });

    if (res.success) {
      setSavedMsg('School settings saved successfully!');
      setTimeout(() => setSavedMsg(''), 3000);
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
            <Settings className="w-6 h-6 text-sky-600" />
            School Information & Admin Settings
          </h1>
          <p className="text-xs text-slate-500 mt-1">Configure global institution branding, address, principal, and contact info.</p>
        </div>

        {savedMsg && (
          <div className="p-3 bg-emerald-50 text-emerald-800 border border-emerald-200 text-xs font-bold rounded-xl flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-emerald-600" />
            <span>{savedMsg}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4 max-w-2xl">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase">School Name</label>
              <input
                type="text"
                value={schoolInfo.name}
                onChange={(e) => setSchoolInfo({ ...schoolInfo, name: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase">Principal Name</label>
              <input
                type="text"
                value={schoolInfo.principalName}
                onChange={(e) => setSchoolInfo({ ...schoolInfo, principalName: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase">Email</label>
              <input
                type="email"
                value={schoolInfo.email}
                onChange={(e) => setSchoolInfo({ ...schoolInfo, email: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 uppercase">Phone</label>
              <input
                type="text"
                value={schoolInfo.phone}
                onChange={(e) => setSchoolInfo({ ...schoolInfo, phone: e.target.value })}
                className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 uppercase">Address</label>
            <input
              type="text"
              value={schoolInfo.address}
              onChange={(e) => setSchoolInfo({ ...schoolInfo, address: e.target.value })}
              className="w-full mt-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-bold"
            />
          </div>

          <button
            type="submit"
            className="px-5 py-2.5 bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs rounded-xl shadow-md flex items-center gap-2 cursor-pointer"
          >
            <Save className="w-4 h-4" />
            <span>Save School Configuration</span>
          </button>
        </form>
      </div>
    </DashboardLayout>
  );
}
