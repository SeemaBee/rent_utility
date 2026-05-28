'use client';

import { AuthProvider } from '@/context/AuthContext';
import { AccountingProvider } from '../context/AccountingContext';

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <AccountingProvider>{children}</AccountingProvider>
    </AuthProvider>
  )
}
