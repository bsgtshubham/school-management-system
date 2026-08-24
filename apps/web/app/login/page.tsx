'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';
import { School, ShieldCheck, Lock, Mail, ArrowRight, CheckCircle } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('admin@school.com');
  const [password, setPassword] = useState('password123');
  const [errorMsg, setErrorMsg] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setIsSubmitting(true);

    const success = await login(email, password);
    setIsSubmitting(false);

    if (success) {
      router.push('/dashboard');
    } else {
      setErrorMsg('Invalid email or password. Please try again.');
    }
  };

  const demoAccounts = [
    { role: 'Super Admin', email: 'superadmin@school.com' },
    { role: 'School Admin', email: 'admin@school.com' },
    { role: 'Principal', email: 'principal@school.com' },
    { role: 'Teacher', email: 'teacher@school.com' },
    { role: 'Accountant', email: 'accountant@school.com' },
    { role: 'Librarian', email: 'librarian@school.com' },
    { role: 'Student', email: 'student@school.com' },
    { role: 'Parent', email: 'parent@school.com' },
  ];

  return (
    <div className="min-h-screen grid lg:grid-cols-12 bg-slate-950 font-sans">
      {/* Left Branding Visual Side */}
      <div className="lg:col-span-6 bg-gradient-to-br from-slate-900 via-sky-950 to-slate-900 p-8 lg:p-12 flex flex-col justify-between relative overflow-hidden border-r border-slate-800">
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-sky-600/10 rounded-full blur-3xl" />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="bg-sky-600 text-white p-3 rounded-2xl shadow-lg shadow-sky-600/30">
              <School className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white tracking-tight">Apex International School</h1>
              <p className="text-xs font-semibold text-sky-400 uppercase tracking-widest">School Management SaaS</p>
            </div>
          </div>
        </div>

        <div className="relative z-10 py-12 max-w-lg">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-500/10 border border-sky-500/20 text-sky-300 text-xs font-semibold rounded-full mb-6">
            <ShieldCheck className="w-4 h-4 text-sky-400" /> Enterprise School ERP 2.0
          </span>
          <h2 className="text-3xl lg:text-4xl font-extrabold text-white leading-tight">
            Streamlining Education, Operations & Academic Excellence
          </h2>
          <p className="text-slate-400 mt-4 text-sm leading-relaxed">
            Unified portal for Administrators, Teachers, Accountants, Students, and Parents with real-time analytics, report cards, fees, and certificate verification.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4 text-xs font-medium text-slate-300">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-sky-400" /> 8 Role-Based Portals
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-sky-400" /> Auto Grade & Results
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-sky-400" /> Digital Fee Receipts
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-sky-400" /> Instant Certificate Verification
            </div>
          </div>
        </div>

        <div className="relative z-10 text-slate-500 text-xs flex justify-between border-t border-slate-800/80 pt-6">
          <span>&copy; 2026 Apex School System</span>
          <span>v1.0.0 Production Ready</span>
        </div>
      </div>

      {/* Right Login Form Side */}
      <div className="lg:col-span-6 bg-slate-900 p-8 lg:p-12 flex flex-col justify-center">
        <div className="max-w-md mx-auto w-full space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-white">Welcome Back</h2>
            <p className="text-slate-400 text-xs mt-1">Sign in to access your school portal dashboard</p>
          </div>

          {/* Quick Demo Credentials Switcher Pills */}
          <div className="bg-slate-950/80 p-3.5 rounded-xl border border-slate-800">
            <p className="text-[11px] font-bold text-sky-400 uppercase tracking-wider mb-2">
              ⚡ Quick Demo Login (Click any role to test):
            </p>
            <div className="flex flex-wrap gap-1.5">
              {demoAccounts.map((acc) => (
                <button
                  key={acc.role}
                  type="button"
                  onClick={() => {
                    setEmail(acc.email);
                    setPassword('password123');
                  }}
                  className={`px-2.5 py-1 text-[11px] font-semibold rounded-lg border transition-all ${
                    email === acc.email
                      ? 'bg-sky-600 text-white border-sky-500 shadow-xs'
                      : 'bg-slate-900 text-slate-400 border-slate-800 hover:bg-slate-800 hover:text-slate-200'
                  }`}
                >
                  {acc.role}
                </button>
              ))}
            </div>
          </div>

          {errorMsg && (
            <div className="p-3 bg-rose-950/50 border border-rose-800 text-rose-300 text-xs font-semibold rounded-xl">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 uppercase mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@school.com"
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-hidden focus:border-sky-500 transition-colors"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="block text-xs font-semibold text-slate-300 uppercase">
                  Password
                </label>
                <a href="#" className="text-xs text-sky-400 hover:underline">
                  Forgot password?
                </a>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-9 pr-4 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-sm text-white focus:outline-hidden focus:border-sky-500 transition-colors"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 py-1">
              <input
                type="checkbox"
                id="remember"
                defaultChecked
                className="w-4 h-4 accent-sky-600 rounded-sm cursor-pointer"
              />
              <label htmlFor="remember" className="text-xs text-slate-400 cursor-pointer">
                Remember my session on this device
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-3 bg-sky-600 hover:bg-sky-500 text-white font-bold text-sm rounded-xl shadow-lg shadow-sky-600/30 flex items-center justify-center gap-2 transition-all disabled:opacity-50 cursor-pointer"
            >
              {isSubmitting ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
