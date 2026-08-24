'use client';

import React, { useEffect, useState } from 'react';
import { DashboardLayout } from '@/components/DashboardLayout';
import { apiRequest } from '@/lib/api-client';
import { Award, Plus, CheckCircle, ExternalLink, ShieldCheck } from 'lucide-react';
import Link from 'next/link';

export default function CertificatesPage() {
  const [certificates, setCertificates] = useState<any[]>([]);

  useEffect(() => {
    apiRequest('/certificates').then((res) => {
      if (res.success && res.data) setCertificates(res.data);
    });
  }, []);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 flex items-center gap-2">
              <Award className="w-6 h-6 text-amber-600" />
              Student Certificates & Digital Verification
            </h1>
            <p className="text-xs text-slate-500 mt-1">Issue official student certificates with tamper-proof verification codes.</p>
          </div>

          <button className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs rounded-xl shadow-md">
            + Issue Certificate
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {certificates.map((cert) => (
            <div key={cert.id} className="bg-white p-6 rounded-3xl border-2 border-amber-200/80 shadow-xs space-y-3 relative overflow-hidden">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-1 bg-amber-100 text-amber-900 font-bold text-[10px] rounded-lg uppercase">
                  {cert.type}
                </span>
                <span className="text-xs font-bold text-amber-700">{cert.certificateNumber}</span>
              </div>
              <h3 className="font-bold text-slate-900 text-base">{cert.title}</h3>
              <p className="text-xs text-slate-600">{cert.description}</p>
              <div className="p-3 bg-amber-50 rounded-2xl border border-amber-100 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-slate-900">
                    Student: {cert.student?.user?.firstName} {cert.student?.user?.lastName}
                  </p>
                  <p className="text-[10px] text-slate-500">Issued by: {cert.issuedBy}</p>
                </div>
                <Link
                  href={`/verify-certificate/${cert.verificationCode}`}
                  className="px-3 py-1 bg-amber-600 text-white font-bold text-xs rounded-xl flex items-center gap-1 hover:bg-amber-700 transition-colors"
                >
                  <ShieldCheck className="w-3.5 h-3.5" /> Verify
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
