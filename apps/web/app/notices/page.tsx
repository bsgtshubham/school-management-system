'use client';

import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { apiRequest } from '@/lib/api-client';
import { BellRing, Plus, Calendar } from 'lucide-react';

export default function NoticesPage() {
  const [notices, setNotices] = useState<any[]>([]);
  const [events, setEvents] = useState<any[]>([]);

  useEffect(() => {
    apiRequest('/notices').then((res) => {
      if (res.success && res.data) setNotices(res.data);
    });
    apiRequest('/events').then((res) => {
      if (res.success && res.data) setEvents(res.data);
    });
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <BellRing className="w-6 h-6 text-amber-600" />
              Notices, Announcements & Events
            </h1>
            <p className="text-xs text-slate-500 mt-1">School-wide notices, emergency announcements, and official events calendar.</p>
          </div>

          <button className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow-md">
            + Post Notice
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Notices Column */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 text-sm">School Notices</h3>
            {notices.map((n) => (
              <div key={n.id} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
                <div className="flex items-center justify-between">
                  <span className="px-2 py-0.5 bg-amber-100 text-amber-800 font-bold text-[9px] rounded-sm uppercase">
                    {n.category}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium">
                    {new Date(n.publishedAt).toLocaleDateString()}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm">{n.title}</h4>
                <p className="text-xs text-slate-600">{n.content}</p>
              </div>
            ))}
          </div>

          {/* Events Column */}
          <div className="space-y-4">
            <h3 className="font-bold text-slate-900 text-sm">Upcoming Events Calendar</h3>
            {events.map((ev) => (
              <div key={ev.id} className="bg-white p-5 rounded-3xl border border-slate-200 shadow-xs space-y-2">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-sky-600" />
                  <span className="text-xs font-bold text-sky-800">
                    {new Date(ev.startDate).toLocaleDateString()}
                  </span>
                </div>
                <h4 className="font-bold text-slate-900 text-sm">{ev.title}</h4>
                <p className="text-xs text-slate-600">{ev.description}</p>
                <p className="text-[11px] text-slate-400 font-medium">Venue: {ev.venue} • Organizer: {ev.organizer}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
