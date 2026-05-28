'use client';

import dynamic from 'next/dynamic';
import { useMemo } from 'react';
import { TrendingUp, TrendingDown, DollarSign, Activity, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { useAccounting } from '../context/AccountingContext';
import { formatCurrency, formatDate, getMonthlyData, getCategoryBreakdown } from '../lib/utils';
import clsx from 'clsx';

const MonthlyChart     = dynamic(() => import('../components/charts/MonthlyChart'),     { ssr: false });
const CategoryPieChart = dynamic(() => import('../components/charts/CategoryPieChart'), { ssr: false });

// ─── Stat Card ────────────────────────────────────────────────────────────────

function StatCard({ label, value, sub, icon: Icon, color, positive }: {
  label: string; value: string; sub: string;
  icon: React.ElementType; color: string; positive?: boolean;
}) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 flex items-start gap-4">
      <div className={`p-3 rounded-xl ${color}`}>
        <Icon className="w-5 h-5 text-white" />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-gray-500 text-xs font-medium mb-1">{label}</p>
        <p className={clsx('text-2xl font-bold', positive === true && 'text-success', positive === false && 'text-danger', positive === undefined && 'text-navy-700')}>
          {value}
        </p>
        <p className="text-gray-400 text-xs mt-1">{sub}</p>
      </div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DashboardPage() {
  const { income, expenses, categories, totalIncome, totalExpenses, netPL, getCategoryName } = useAccounting();

  const monthlyData     = useMemo(() => getMonthlyData(income, expenses, 6), [income, expenses]);
  const categoryData    = useMemo(() => getCategoryBreakdown(expenses, categories), [expenses, categories]);

  // Recent 10 transactions (combined, sorted newest first)
  const recent = useMemo(() => {
    const inc = income.map(e => ({ ...e, kind: 'income'  as const }));
    const exp = expenses.map(e => ({ ...e, kind: 'expense' as const, source: '' }));
    return [...inc, ...exp].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 10);
  }, [income, expenses]);

  return (
    <div className="p-6 space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-navy-700">Dashboard</h1>
        <p className="text-gray-500 text-sm mt-0.5">Financial overview at a glance</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard label="Total Income"   value={formatCurrency(totalIncome)}   sub={`${income.length} entries`}    icon={TrendingUp}   color="bg-success"     positive={true}  />
        <StatCard label="Total Expenses" value={formatCurrency(totalExpenses)} sub={`${expenses.length} entries`}  icon={TrendingDown}  color="bg-danger"      positive={false} />
        <StatCard label="Net Profit / Loss" value={formatCurrency(netPL)}     sub={netPL >= 0 ? 'Profitable' : 'Running at a loss'} icon={DollarSign} color={netPL >= 0 ? 'bg-success' : 'bg-danger'} positive={netPL >= 0} />
        <StatCard label="Transactions"   value={String(income.length + expenses.length)} sub="total entries" icon={Activity} color="bg-navy-700" />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-sm font-semibold text-navy-700 mb-4">Monthly Income vs Expenses</h2>
          <MonthlyChart data={monthlyData} />
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-sm font-semibold text-navy-700 mb-4">Expense Breakdown</h2>
          <CategoryPieChart data={categoryData} />
        </div>
      </div>

      {/* Recent transactions */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
          <h2 className="text-sm font-semibold text-navy-700">Recent Transactions</h2>
          <span className="text-xs text-gray-400">Last 10</span>
        </div>
        <div className="divide-y divide-gray-50">
          {recent.length === 0 ? (
            <p className="text-center text-gray-400 text-sm py-10">No transactions yet</p>
          ) : (
            recent.map(tx => (
              <div key={tx.id} className="flex items-center gap-4 px-5 py-3 hover:bg-gray-50/50 transition-colors">
                <div className={clsx(
                  'w-8 h-8 rounded-full flex items-center justify-center shrink-0',
                  tx.kind === 'income' ? 'bg-green-50' : 'bg-red-50',
                )}>
                  {tx.kind === 'income'
                    ? <ArrowUpRight className="w-4 h-4 text-success" />
                    : <ArrowDownRight className="w-4 h-4 text-danger" />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 truncate">
                    {tx.kind === 'income' ? (tx as typeof income[0]).source : getCategoryName(tx.categoryId)}
                  </p>
                  <p className="text-xs text-gray-400 truncate">
                    {formatDate(tx.date)}{tx.description ? ` · ${tx.description}` : ''}
                  </p>
                </div>
                <span className={clsx('text-sm font-semibold shrink-0', tx.kind === 'income' ? 'text-success' : 'text-danger')}>
                  {tx.kind === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
