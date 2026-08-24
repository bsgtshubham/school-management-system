'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiRequest } from './api-client';

export interface UserSession {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  avatarUrl?: string;
  studentProfile?: any;
  teacherProfile?: any;
  parentProfile?: any;
  staffProfile?: any;
}

interface AuthContextType {
  user: UserSession | null;
  loading: boolean;
  login: (email: string, pass: string) => Promise<boolean>;
  logout: () => void;
  selectedChildId?: string;
  setSelectedChildId: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserSession | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedChildId, setSelectedChildId] = useState<string>('');
  const router = useRouter();

  useEffect(() => {
    const fetchMe = async () => {
      const token = localStorage.getItem('sms_access_token');
      if (!token) {
        setLoading(false);
        return;
      }

      const res = await apiRequest('/auth/me');
      if (res.success && res.data) {
        setUser(res.data);
        if (res.data.parentProfile?.students?.length > 0) {
          setSelectedChildId(res.data.parentProfile.students[0].id);
        }
      } else {
        localStorage.removeItem('sms_access_token');
      }
      setLoading(false);
    };

    fetchMe();
  }, []);

  const login = async (email: string, pass: string): Promise<boolean> => {
    setLoading(true);
    const res = await apiRequest('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password: pass }),
    });

    if (res.success && res.data) {
      localStorage.setItem('sms_access_token', res.data.accessToken);
      localStorage.setItem('sms_refresh_token', res.data.refreshToken);
      setUser(res.data.user);
      if (res.data.user.parentProfile?.students?.length > 0) {
        setSelectedChildId(res.data.user.parentProfile.students[0].id);
      }
      setLoading(false);
      return true;
    }

    setLoading(false);
    return false;
  };

  const logout = () => {
    localStorage.removeItem('sms_access_token');
    localStorage.removeItem('sms_refresh_token');
    setUser(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        selectedChildId,
        setSelectedChildId,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
