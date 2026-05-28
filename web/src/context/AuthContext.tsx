'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

interface User {
  email: string;
}

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);
const STORAGE_KEY = 'accounting_app_auth';

function validateCredentials(email: string, password: string) {
  return email === 'admin@example.com' && password === 'Password123';
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const stored = JSON.parse(raw) as { user?: User };
        if (stored?.user?.email) {
          setUser(stored.user);
        }
      }
    } catch {
      // ignore malformed localStorage
    } finally {
      setLoading(false);
    }
  }, []);

  const login = async (email: string, password: string) => {
    if (validateCredentials(email.trim(), password)) {
      const newUser = { email: email.trim() };
      setUser(newUser);
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ user: newUser }));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const value = useMemo(
    () => ({
      user,
      isAuthenticated: Boolean(user),
      loading,
      login,
      logout,
    }),
    [user, loading],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}