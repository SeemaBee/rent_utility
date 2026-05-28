'use client';

import React, {
  createContext,
  useContext,
  useReducer,
  useEffect,
  useMemo,
  type ReactNode,
} from 'react';
import type { AccountingState, Category, IncomeEntry, ExpenseEntry, InvestmentEntry } from '../types';
import { DEFAULT_CATEGORIES, SAMPLE_INCOME, SAMPLE_EXPENSES, SAMPLE_INVESTMENT } from '../lib/seed';
import { generateId } from '../lib/utils';
import { format } from 'date-fns';

// ─── Actions ──────────────────────────────────────────────────────────────────

type Action =
  | { type: 'LOAD'; payload: AccountingState }
  | { type: 'ADD_CATEGORY'; payload: Omit<Category, 'id' | 'isSystem' | 'isDeleted' | 'createdAt'> }
  | { type: 'UPDATE_CATEGORY'; payload: Category }
  | { type: 'DELETE_CATEGORY'; payload: string }
  | { type: 'ADD_INCOME'; payload: Omit<IncomeEntry, 'id' | 'createdAt'> }
  | { type: 'UPDATE_INCOME'; payload: IncomeEntry }
  | { type: 'DELETE_INCOME'; payload: string }
  | { type: 'ADD_EXPENSE'; payload: Omit<ExpenseEntry, 'id' | 'createdAt'> }
  | { type: 'UPDATE_EXPENSE'; payload: ExpenseEntry }
  | { type: 'DELETE_EXPENSE'; payload: string }
  | { type: 'ADD_INVESTMENT'; payload: Omit<InvestmentEntry, 'id' | 'createdAt'> }
  | { type: 'UPDATE_INVESTMENT'; payload: InvestmentEntry }
  | { type: 'DELETE_INVESTMENT'; payload: string };

// ─── Reducer ──────────────────────────────────────────────────────────────────

function reducer(state: AccountingState, action: Action): AccountingState {
  const now = format(new Date(), 'yyyy-MM-dd');
  switch (action.type) {
    case 'LOAD':
      return action.payload;

    case 'ADD_CATEGORY':
      return {
        ...state,
        categories: [
          ...state.categories,
          { ...action.payload, id: `cat_${generateId()}`, isSystem: false, isDeleted: false, createdAt: now },
        ],
      };
    case 'UPDATE_CATEGORY':
      return {
        ...state,
        categories: state.categories.map(c => c.id === action.payload.id ? action.payload : c),
      };
    case 'DELETE_CATEGORY':
      return {
        ...state,
        categories: state.categories.map(c =>
          c.id === action.payload ? { ...c, isDeleted: true } : c,
        ),
      };

    case 'ADD_INCOME':
      return {
        ...state,
        income: [{ ...action.payload, id: `inc_${generateId()}`, createdAt: now }, ...state.income],
      };
    case 'UPDATE_INCOME':
      return {
        ...state,
        income: state.income.map(i => i.id === action.payload.id ? action.payload : i),
      };
    case 'DELETE_INCOME':
      return { ...state, income: state.income.filter(i => i.id !== action.payload) };

    case 'ADD_EXPENSE':
      return {
        ...state,
        expenses: [{ ...action.payload, id: `exp_${generateId()}`, createdAt: now }, ...state.expenses],
      };
    case 'UPDATE_EXPENSE':
      return {
        ...state,
        expenses: state.expenses.map(e => e.id === action.payload.id ? action.payload : e),
      };
    case 'DELETE_EXPENSE':
      return { ...state, expenses: state.expenses.filter(e => e.id !== action.payload) };

    case 'ADD_INVESTMENT':
      return {
        ...state,
        investments: [{ ...action.payload, id: `inv_${generateId()}`, createdAt: now }, ...state.investments],
      };
    case 'UPDATE_INVESTMENT':
      return {
        ...state,
        investments: state.investments.map(i => i.id === action.payload.id ? action.payload : i),
      };
    case 'DELETE_INVESTMENT':
      return {
        ...state,
        investments: state.investments.filter(i => i.id !== action.payload),
      };

    default:
      return state;
  }
}

// ─── Context shape ────────────────────────────────────────────────────────────

interface AccountingCtx extends AccountingState {
  totalIncome: number;
  totalExpenses: number;
  netPL: number;
  addCategory: (d: Omit<Category, 'id' | 'isSystem' | 'isDeleted' | 'createdAt'>) => void;
  updateCategory: (c: Category) => void;
  deleteCategory: (id: string) => void;
  addIncome: (d: Omit<IncomeEntry, 'id' | 'createdAt'>) => void;
  updateIncome: (e: IncomeEntry) => void;
  deleteIncome: (id: string) => void;
  addExpense: (d: Omit<ExpenseEntry, 'id' | 'createdAt'>) => void;
  updateExpense: (e: ExpenseEntry) => void;
  deleteExpense: (id: string) => void;
  addInvestment: (d: any) => void;
  updateInvestment: (d: any) => void;
  deleteInvestment: (id: string) => void;
  getCategoryName: (id: string) => string;
  isCategoryInUse: (id: string) => boolean;
}

const Ctx = createContext<AccountingCtx | null>(null);
const STORAGE_KEY = 'accounting_app_v1';

const defaultState: AccountingState = {
  categories: DEFAULT_CATEGORIES,
  income: SAMPLE_INCOME,
  expenses: SAMPLE_EXPENSES,
  investments: SAMPLE_INVESTMENT,
};

// ─── Provider ─────────────────────────────────────────────────────────────────

export function AccountingProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, defaultState);

  // Hydrate from localStorage once on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: 'LOAD', payload: JSON.parse(raw) });
    } catch { /* ignore */ }
  }, []);

  // Persist on every change
  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch { /* ignore quota */ }
  }, [state]);

  const totalIncome = useMemo(() => state.income.reduce((s, e) => s + e.amount, 0), [state.income]);
  const totalExpenses = useMemo(() => state.expenses.reduce((s, e) => s + e.amount, 0), [state.expenses]);
  const netPL = totalIncome - totalExpenses;

  const getCategoryName = (id: string) =>
    state.categories.find(c => c.id === id)?.name ?? 'Unknown';

  const isCategoryInUse = (id: string) =>
    state.income.some(i => i.categoryId === id) ||
    state.expenses.some(e => e.categoryId === id) ||
    state.investments.some(i => i.categoryId === id);

  const value: AccountingCtx = {
    ...state,
    totalIncome, totalExpenses, netPL,
    addCategory: d => dispatch({ type: 'ADD_CATEGORY', payload: d }),
    updateCategory: c => dispatch({ type: 'UPDATE_CATEGORY', payload: c }),
    deleteCategory: id => dispatch({ type: 'DELETE_CATEGORY', payload: id }),
    addIncome: d => dispatch({ type: 'ADD_INCOME', payload: d }),
    updateIncome: e => dispatch({ type: 'UPDATE_INCOME', payload: e }),
    deleteIncome: id => dispatch({ type: 'DELETE_INCOME', payload: id }),
    addExpense: d => dispatch({ type: 'ADD_EXPENSE', payload: d }),
    updateExpense: e => dispatch({ type: 'UPDATE_EXPENSE', payload: e }),
    deleteExpense: id => dispatch({ type: 'DELETE_EXPENSE', payload: id }),
    addInvestment: d => dispatch({ type: 'ADD_INVESTMENT', payload: d }),
    updateInvestment: e => dispatch({ type: 'UPDATE_INVESTMENT', payload: e }),
    deleteInvestment: id => dispatch({ type: 'DELETE_INVESTMENT', payload: id }),
    getCategoryName, isCategoryInUse,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAccounting() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useAccounting must be inside AccountingProvider');
  return ctx;
}
