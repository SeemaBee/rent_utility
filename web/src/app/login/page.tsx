'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../context/AuthContext';

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [email, setEmail] = useState('admin@example.com');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setSubmitting(true);

    const success = await login(email, password);
    setSubmitting(false);

    if (success) {
      router.replace('/');
    } else {
      setError('Invalid email or password.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
      <div className="w-full max-w-6xl overflow-hidden rounded-[2rem] bg-white shadow-[0_30px_60px_rgba(15,23,42,0.12)] sm:grid sm:grid-cols-2">
        <div className="hidden md:flex items-center justify-center bg-gradient-to-br from-navy-800 via-slate-900 to-navy-700 p-8 md:p-10 text-white">
          <div className="space-y-6 max-w-sm">
            <div>
              <p className="text-5xl font-semibold tracking-tight">AccountPro</p>
              <p className="mt-3 text-sm leading-6 text-slate-200/90 sm:text-base">
                Securely manage your income, expenses, and financial insights in one powerful dashboard.
              </p>
            </div>
            <div className="rounded-3xl border border-white/10 bg-white/5 p-5 text-sm text-slate-200/80">
              <p className="font-semibold">Welcome back!</p>
              <p className="mt-2 text-slate-300">Sign in to continue to your dashboard.</p>
            </div>
          </div>
        </div>

        <div className="p-8 sm:p-10">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-navy-700">AccountPro</p>
            <h1 className="mt-4 text-3xl font-semibold text-slate-900 sm:text-4xl">Sign in to your account</h1>
            <p className="mt-3 text-sm text-slate-500 sm:text-base">
              Use your registered email and password to access the financial dashboard.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <label className="block">
              <span className="text-sm font-medium text-slate-700">Email address</span>
              <input
                value={email}
                onChange={e => setEmail(e.target.value)}
                type="email"
                required
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-navy-500 focus:bg-white focus:ring-2 focus:ring-navy-100"
              />
            </label>

            <label className="block">
              <span className="text-sm font-medium text-slate-700">Password</span>
              <input
                value={password}
                onChange={e => setPassword(e.target.value)}
                type="password"
                required
                className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-navy-500 focus:bg-white focus:ring-2 focus:ring-navy-100"
              />
            </label>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="flex w-full items-center justify-center rounded-3xl bg-navy-700 px-4 py-3 text-sm font-semibold text-white transition hover:bg-navy-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>

          <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-500">
            <p className="font-medium text-slate-700">Test credentials</p>
            <p className="mt-2">
              <span className="font-semibold text-slate-900">admin@example.com</span> /{' '}
              <span className="font-semibold text-slate-900">Password123</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}