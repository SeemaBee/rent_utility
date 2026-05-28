import { format, parseISO, subMonths, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';
import type { IncomeEntry, ExpenseEntry, Category, MonthlyData, CategoryBreakdown } from '../types';

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatDate(dateStr: string): string {
  try {
    return format(parseISO(dateStr), 'MMM dd, yyyy');
  } catch {
    return dateStr;
  }
}

export function generateId(): string {
  return `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

export function getMonthlyData(
  income: IncomeEntry[],
  expenses: ExpenseEntry[],
  months = 6,
): MonthlyData[] {
  const data: MonthlyData[] = [];
  const now = new Date();

  for (let i = months - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const monthKey = format(d, 'yyyy-MM');
    const label = format(d, 'MMM yy');

    const inc = income
      .filter(e => e.date.startsWith(monthKey))
      .reduce((s, e) => s + e.amount, 0);

    const exp = expenses
      .filter(e => e.date.startsWith(monthKey))
      .reduce((s, e) => s + e.amount, 0);

    data.push({ month: label, income: inc, expenses: exp });
  }
  return data;
}

const PIE_COLORS = [
  '#C65628', '#243859', '#2B8B56', '#D93737', '#A3BDE8',
  '#6366F1', '#F59E0B', '#14B8A6', '#EC4899', '#8B5CF6',
];

export function getCategoryBreakdown(
  expenses: ExpenseEntry[],
  categories: Category[],
): CategoryBreakdown[] {
  const map = new Map<string, number>();
  expenses.forEach(e => {
    map.set(e.categoryId, (map.get(e.categoryId) ?? 0) + e.amount);
  });
  return Array.from(map.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([catId, value], idx) => ({
      name: categories.find(c => c.id === catId)?.name ?? 'Unknown',
      value,
      fill: PIE_COLORS[idx % PIE_COLORS.length],
    }));
}

export function filterByPeriod<T extends { date: string }>(
  items: T[],
  period: string,
): T[] {
  const now = new Date();
  if (period === 'all') return items;

  const monthsBack: Record<string, number> = {
    '1m': 1, '3m': 3, '6m': 6, '12m': 12,
  };
  const m = monthsBack[period];
  if (!m) return items;

  const start = startOfMonth(subMonths(now, m - 1));
  const end = endOfMonth(now);

  return items.filter(item => {
    try {
      return isWithinInterval(parseISO(item.date), { start, end });
    } catch {
      return false;
    }
  });
}

export function exportToCsv(rows: Record<string, unknown>[], filename: string) {
  if (rows.length === 0) return;
  const headers = Object.keys(rows[0]);
  const csv = [
    headers.join(','),
    ...rows.map(r =>
      headers
        .map(h => {
          const v = String(r[h] ?? '');
          return v.includes(',') || v.includes('"') ? `"${v.replace(/"/g, '""')}"` : v;
        })
        .join(','),
    ),
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
