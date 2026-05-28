'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  TrendingUp,
  TrendingDown,
  Tag,
  BarChart2,
  Wallet,
  LogOut,
} from 'lucide-react';
import clsx from 'clsx';
import { useAuth } from '@/context/AuthContext';

const NAV = [
  { href: '/', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/income', label: 'Income', icon: TrendingUp },
  { href: '/expenses', label: 'Expenses', icon: TrendingDown },
  { href: '/categories', label: 'Categories', icon: Tag },
  { href: '/investment', label: 'Investments', icon: Wallet },
  { href: '/reports', label: 'Reports', icon: BarChart2 },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const {logout} = useAuth();

  return (
    <aside className="w-60 min-h-screen bg-navy-700 flex flex-col shrink-0">
      {/* Brand */}
      <div className="flex items-center gap-3 px-5 py-6 border-b border-navy-800">
        <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
          <Wallet className="w-4 h-4 text-white" />
        </div>
        <div>
          <p className="text-white font-semibold text-sm leading-tight">AccountPro</p>
          <p className="text-navy-100 text-xs">Financial Manager</p>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 space-y-1">
        {NAV.map(({ href, label, icon: Icon }) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href);
          return (
            <Link
              key={href}
              href={href}
              className={clsx(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors',
                active
                  ? 'bg-primary text-white'
                  : 'text-navy-100 hover:bg-navy-800 hover:text-white',
              )}>
              <Icon className="w-4 h-4 shrink-0" />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-4 border-t border-navy-800 space-y-3">
        <button
          type="button"
          onClick={() => {
            logout();
            router.push('/login');
          }}
          className="flex w-full items-center justify-center gap-2 rounded-2xl border border-navy-600 bg-navy-800 px-3 py-3 text-sm font-semibold text-navy-100 transition hover:border-navy-500 hover:bg-navy-700"
        >
          <LogOut className="w-4 h-4" />
          Log out
        </button>
        <p className="text-navy-100 text-xs">© 2025 AccountPro</p>
      </div>
    </aside>
  );
}
