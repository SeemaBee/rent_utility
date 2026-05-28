import type { Metadata } from 'next';
import './globals.css';
import { Providers } from '../components/Providers';
import Sidebar from '../components/Sidebar';
import AuthGuard from '@/components/AuthGuard';

export const metadata: Metadata = {
  title: 'AccountPro – Financial Manager',
  description: 'Company accounting management application',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <div className="flex h-screen overflow-hidden">
            <main className="flex-1 overflow-y-auto">
              <AuthGuard>
                {children}
              </AuthGuard>
            </main>
          </div>
        </Providers>
      </body>
    </html>
  );
}
