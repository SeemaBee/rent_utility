'use client';

import dynamic from 'next/dynamic';
import { useState, useMemo } from 'react';
import { Download, BarChart2, DollarSign, TrendingUp, TrendingDown } from 'lucide-react';
import { useAccounting } from '../../context/AccountingContext';
import {
  formatCurrency, formatDate, getMonthlyData,
  getCategoryBreakdown, filterByPeriod, exportToCsv,
} from '../../lib/utils';
import clsx from 'clsx';

const MonthlyChart     = dynamic(() => import('../../components/charts/MonthlyChart'),     { ssr: false });
const CategoryPieChart = dynamic(() => import('../../components/charts/CategoryPieChart'), { ssr: false });

const PERIODS = [
  { label: 'Last Month',    value: '1m'  },
  { label: 'Last 3 Months', value: '3m'  },
  { label: 'Last 6 Months', value: '6m'  },
  { label: 'Last Year',     value: '12m' },
  { label: 'All Time',      value: 'all' },
];

export default function ReportsPage() {
  const { income, expenses, categories, getCategoryName } = useAccounting();
  const [period, setPeriod] = useState('3m');

  const filtIncome   = useMemo(() => filterByPeriod(income,   period), [income,   period]);
  const filtExpenses = useMemo(() => filterByPeriod(expenses, period), [expenses, period]);

  const totalIncome   = useMemo(() => filtIncome.reduce(  (s, e) => s + e.amount, 0), [filtIncome]);
  const totalExpenses = useMemo(() => filtExpenses.reduce((s, e) => s + e.amount, 0), [filtExpenses]);
  const netPL         = totalIncome - totalExpenses;

  const months        = period === '12m' ? 12 : period === '6m' ? 6 : period === '3m' ? 3 : period === '1m' ? 1 : 6;
  const monthlyData   = useMemo(() => getMonthlyData(filtIncome, filtExpenses, Math.max(months, 2)), [filtIncome, filtExpenses, months]);
  const categoryData  = useMemo(() => getCategoryBreakdown(filtExpenses, categories), [filtExpenses, categories]);

  // Category breakdown table
  const catTable = useMemo(() => {
    const map = new Map<string, number>();
    filtExpenses.forEach(e => map.set(e.categoryId, (map.get(e.categoryId) ?? 0) + e.amount));
    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .map(([id, total]) => ({
        category: getCategoryName(id),
        total,
        pct: totalExpenses > 0 ? ((total / totalExpenses) * 100).toFixed(1) : '0',
        count: filtExpenses.filter(e => e.categoryId === id).length,
      }));
  }, [filtExpenses, getCategoryName, totalExpenses]);

  const handleExportIncome = () => {
    exportToCsv(
      filtIncome.map(e => ({
        Date: e.date, Source: e.source,
        Category: getCategoryName(e.categoryId),
        Amount: e.amount, Description: e.description,
      })),
      `income_${period}.csv`,
    );
  };

  const handleExportExpenses = () => {
    exportToCsv(
      filtExpenses.map(e => ({
        Date: e.date, Category: getCategoryName(e.categoryId),
        Amount: e.amount, Description: e.description,
      })),
      `expenses_${period}.csv`,
    );
  };

  const handleExportFull = () => {
    const rows = [
      ...filtIncome.map(e => ({
        Type: 'Income', Date: e.date, Source: e.source,
        Category: getCategoryName(e.categoryId),
        Amount: e.amount, Description: e.description,
      })),
      ...filtExpenses.map(e => ({
        Type: 'Expense', Date: e.date, Source: '',
        Category: getCategoryName(e.categoryId),
        Amount: -e.amount, Description: e.description,
      })),
    ].sort((a, b) => b.Date.localeCompare(a.Date));
    exportToCsv(rows, `report_${period}.csv`);
  };

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-navy-700">Reports</h1>
          <p className="text-gray-500 text-sm mt-0.5">Financial analysis and data export</p>
        </div>

        {/* Export buttons */}
        <div className="flex gap-2">
          <button onClick={handleExportIncome}
            className="flex items-center gap-1.5 border border-success text-success px-3 py-2 rounded-xl text-xs font-medium hover:bg-green-50 transition-colors">
            <Download className="w-3.5 h-3.5" /> Export Income
          </button>
          <button onClick={handleExportExpenses}
            className="flex items-center gap-1.5 border border-danger text-danger px-3 py-2 rounded-xl text-xs font-medium hover:bg-red-50 transition-colors">
            <Download className="w-3.5 h-3.5" /> Export Expenses
          </button>
          <button onClick={handleExportFull}
            className="flex items-center gap-1.5 bg-navy-700 text-white px-3 py-2 rounded-xl text-xs font-medium hover:bg-navy-800 transition-colors">
            <Download className="w-3.5 h-3.5" /> Full Report CSV
          </button>
        </div>
      </div>

      {/* Period selector */}
      <div className="flex bg-gray-100 rounded-xl p-1 w-fit gap-1">
        {PERIODS.map(p => (
          <button key={p.value} onClick={() => setPeriod(p.value)}
            className={clsx(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap',
              period === p.value ? 'bg-white text-navy-700 shadow-sm' : 'text-gray-500 hover:text-gray-700',
            )}>
            {p.label}
          </button>
        ))}
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        {[
          { label: 'Income',        val: totalIncome,   icon: TrendingUp,   color: 'text-success', bg: 'bg-green-50' },
          { label: 'Expenses',      val: totalExpenses, icon: TrendingDown,  color: 'text-danger',  bg: 'bg-red-50'   },
          { label: 'Net P / L',     val: netPL,         icon: DollarSign,   color: netPL >= 0 ? 'text-success' : 'text-danger', bg: netPL >= 0 ? 'bg-green-50' : 'bg-red-50' },
          { label: 'Transactions',  val: filtIncome.length + filtExpenses.length, icon: BarChart2, color: 'text-navy-700', bg: 'bg-navy-50', isCnt: true },
        ].map(({ label, val, icon: Icon, color, bg, isCnt }) => (
          <div key={label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`p-2.5 rounded-xl ${bg}`}><Icon className={`w-5 h-5 ${color}`} /></div>
            <div>
              <p className="text-xs text-gray-500 font-medium">{label}</p>
              <p className={`text-xl font-bold ${color}`}>
                {isCnt ? val : formatCurrency(val as number)}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="xl:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-sm font-semibold text-navy-700 mb-4">Monthly Trend</h2>
          <MonthlyChart data={monthlyData} />
        </div>
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="text-sm font-semibold text-navy-700 mb-4">Expense Breakdown</h2>
          <CategoryPieChart data={categoryData} />
        </div>
      </div>

      {/* Category breakdown table */}
      {catTable.length > 0 && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-50">
            <h2 className="text-sm font-semibold text-navy-700">Expense by Category</h2>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Category', 'Entries', 'Total Amount', 'Share'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {catTable.map(row => (
                <tr key={row.category} className="hover:bg-gray-50/50">
                  <td className="px-4 py-3 font-medium text-gray-800">{row.category}</td>
                  <td className="px-4 py-3 text-gray-500">{row.count}</td>
                  <td className="px-4 py-3 font-semibold text-danger">{formatCurrency(row.total)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-100 rounded-full h-1.5 max-w-[80px]">
                        <div
                          className="bg-danger h-1.5 rounded-full"
                          style={{ width: `${row.pct}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500">{row.pct}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Detailed transactions */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-50">
          <h2 className="text-sm font-semibold text-navy-700">All Transactions</h2>
          <span className="text-xs text-gray-400">
            {filtIncome.length + filtExpenses.length} entries · sorted by date
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100">
                {['Type', 'Date', 'Category / Source', 'Amount', 'Description'].map(h => (
                  <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {[
                ...filtIncome.map(e => ({ ...e, kind: 'income' as const })),
                ...filtExpenses.map(e => ({ ...e, kind: 'expense' as const, source: '' })),
              ]
                .sort((a, b) => b.date.localeCompare(a.date))
                .map(tx => (
                  <tr key={tx.id} className="hover:bg-gray-50/50">
                    <td className="px-4 py-3">
                      <span className={clsx(
                        'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
                        tx.kind === 'income'
                          ? 'bg-green-50 text-success border border-green-100'
                          : 'bg-red-50 text-danger border border-red-100',
                      )}>
                        {tx.kind === 'income' ? 'Income' : 'Expense'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{formatDate(tx.date)}</td>
                    <td className="px-4 py-3 text-gray-800">
                      {tx.kind === 'income' ? (tx as typeof income[0]).source : getCategoryName(tx.categoryId)}
                    </td>
                    <td className={clsx('px-4 py-3 font-semibold whitespace-nowrap',
                      tx.kind === 'income' ? 'text-success' : 'text-danger')}>
                      {tx.kind === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                    </td>
                    <td className="px-4 py-3 text-gray-400 max-w-xs truncate">{tx.description || '—'}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
