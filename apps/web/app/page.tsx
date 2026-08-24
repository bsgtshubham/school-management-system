'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/lib/auth-context';

export default function Home() {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading) {
      if (user) {
        router.push('/dashboard');
      } else {
        router.push('/login');
      }
    }
  }, [user, loading, router]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 text-white">
      <div className="flex items-center gap-3">
        <div className="w-6 h-6 border-3 border-sky-500 border-t-transparent rounded-full animate-spin" />
        <span className="font-semibold text-sm">Initializing Apex SMS...</span>
      </div>
    </div>
  );
}
