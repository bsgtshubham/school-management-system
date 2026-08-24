'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { apiRequest } from '@/lib/api-client';
import { ShieldCheck, School, CheckCircle2, XCircle, Award, Calendar, User } from 'lucide-react';
import Link from 'next/link';

export default function PublicVerifyCertificatePage() {
  const params = useParams();
  const certificateNumber = params?.certificateNumber as string;
  const [verificationResult, setVerificationResult] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (certificateNumber) {
      apiRequest(`/certificates/verify/${certificateNumber}`).then((res) => {
        setVerificationResult(res);
        setLoading(false);
      });
    }
  }, [certificateNumber]);

  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col justify-between p-6 font-sans">
      {/* Header Branding */}
      <div className="max-w-3xl mx-auto w-full flex items-center justify-between py-4 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="bg-sky-600 text-white p-2.5 rounded-2xl">
            <School className="w-6 h-6" />
          </div>
          <div>
            <h1 className="font-bold text-white text-base">Apex International School</h1>
            <p className="text-xs text-sky-400 font-semibold">Official Certificate Verification System</p>
          </div>
        </div>
        <Link href="/login" className="text-xs text-slate-400 hover:text-white font-medium">
          Portal Login &rarr;
        </Link>
      </div>

      {/* Main Verification Card */}
      <div className="max-w-xl mx-auto w-full my-12">
        {loading ? (
          <div className="text-center py-12 text-slate-400">Verifying credential against registry...</div>
        ) : verificationResult?.verified ? (
          <div className="bg-slate-900 border-2 border-emerald-500/60 rounded-3xl p-8 shadow-2xl space-y-6 relative overflow-hidden">
            <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl" />

            <div className="flex items-center gap-3 text-emerald-400">
              <CheckCircle2 className="w-8 h-8 shrink-0" />
              <div>
                <h2 className="text-xl font-bold text-white">Genuine Certificate Verified</h2>
                <p className="text-xs text-emerald-400 font-medium">Authentic record issued by Apex International School</p>
              </div>
            </div>

            <div className="p-4 bg-slate-950/80 rounded-2xl border border-slate-800 space-y-3 text-xs">
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Certificate Number:</span>
                <span className="font-bold text-sky-400">{verificationResult.data.certificateNumber}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Recipient Student:</span>
                <span className="font-bold text-white">{verificationResult.data.studentName}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Award Title:</span>
                <span className="font-bold text-amber-300">{verificationResult.data.title}</span>
              </div>
              <div className="flex justify-between border-b border-slate-800 pb-2">
                <span className="text-slate-400">Issue Date:</span>
                <span>{new Date(verificationResult.data.issueDate).toLocaleDateString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Issued By:</span>
                <span>{verificationResult.data.issuedBy}</span>
              </div>
            </div>

            <div className="p-3 bg-emerald-950/40 border border-emerald-800/60 rounded-xl text-center text-[11px] text-emerald-300 font-semibold">
              🔒 Verification Code: {verificationResult.data.verificationCode}
            </div>
          </div>
        ) : (
          <div className="bg-slate-900 border-2 border-rose-500/60 rounded-3xl p-8 shadow-2xl space-y-4 text-center">
            <XCircle className="w-12 h-12 text-rose-500 mx-auto" />
            <h2 className="text-xl font-bold text-white">Certificate Not Found</h2>
            <p className="text-xs text-rose-300 max-w-sm mx-auto">
              The requested certificate number or verification code could not be verified in our official registry.
            </p>
          </div>
        )}
      </div>

      <div className="max-w-3xl mx-auto w-full text-center text-xs text-slate-500 border-t border-slate-800/60 pt-6">
        &copy; 2026 Apex International School • Public Credential Validation Service
      </div>
    </div>
  );
}
