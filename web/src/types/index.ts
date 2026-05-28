export type CategoryType = 'income' | 'expense' | 'investment';

export interface Category {
  id: string;
  name: string;
  type: CategoryType;
  description: string;
  isSystem: boolean;
  isDeleted: boolean;
  createdAt: string;
}

export interface IncomeEntry {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number;
  source: string;
  categoryId: string;
  description: string;
  createdAt: string;
}

export interface ExpenseEntry {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number;
  categoryId: string;
  description: string;
  createdAt: string;
}

export interface InvestmentEntry {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number;
  source: string;
  categoryId: string;
  description: string;
  createdAt: string;
}

export interface AccountingState {
  categories: Category[];
  income: IncomeEntry[];
  expenses: ExpenseEntry[];
  investments: InvestmentEntry[];
}

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
}

export interface CategoryBreakdown {
  name: string;
  value: number;
  fill: string;
}
