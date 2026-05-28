import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {format} from 'date-fns';

// ─── Types ───────────────────────────────────────────────────────────────────

export type CategoryType = 'income' | 'expense';

export type Category = {
  id: string;
  name: string;
  type: CategoryType;
  description: string;
  isSystem: boolean; // system categories cannot be deleted
  isDeleted: boolean; // soft delete
};

export type IncomeEntry = {
  id: string;
  date: string; // 'yyyy-MM-dd'
  amount: number;
  source: string;
  categoryId: string;
  description: string;
};

export type ExpenseEntry = {
  id: string;
  date: string; // 'yyyy-MM-dd'
  amount: number;
  categoryId: string;
  description: string;
};

// ─── Default system categories ───────────────────────────────────────────────

export const DEFAULT_CATEGORIES: Category[] = [
  // Income
  {
    id: 'sys_inc_1',
    name: 'Client Payment',
    type: 'income',
    description: 'Payments received from clients',
    isSystem: true,
    isDeleted: false,
  },
  {
    id: 'sys_inc_2',
    name: 'Project Revenue',
    type: 'income',
    description: 'Revenue from project deliverables',
    isSystem: true,
    isDeleted: false,
  },
  {
    id: 'sys_inc_3',
    name: 'Service Income',
    type: 'income',
    description: 'Income from services rendered',
    isSystem: true,
    isDeleted: false,
  },
  {
    id: 'sys_inc_4',
    name: 'Consulting Fee',
    type: 'income',
    description: 'Consulting and advisory fees',
    isSystem: true,
    isDeleted: false,
  },
  {
    id: 'sys_inc_5',
    name: 'Other Income',
    type: 'income',
    description: 'Miscellaneous income sources',
    isSystem: true,
    isDeleted: false,
  },
  // Expense
  {
    id: 'sys_exp_1',
    name: 'Salaries',
    type: 'expense',
    description: 'Employee salaries and wages',
    isSystem: true,
    isDeleted: false,
  },
  {
    id: 'sys_exp_2',
    name: 'Rent',
    type: 'expense',
    description: 'Office and facility rent',
    isSystem: true,
    isDeleted: false,
  },
  {
    id: 'sys_exp_3',
    name: 'Electricity Bills',
    type: 'expense',
    description: 'Electricity and utility bills',
    isSystem: true,
    isDeleted: false,
  },
  {
    id: 'sys_exp_4',
    name: 'Consultant Payments',
    type: 'expense',
    description: 'Payments to external consultants',
    isSystem: true,
    isDeleted: false,
  },
  {
    id: 'sys_exp_5',
    name: 'Miscellaneous',
    type: 'expense',
    description: 'Other miscellaneous expenses',
    isSystem: true,
    isDeleted: false,
  },
];

// ─── Demo seed data ───────────────────────────────────────────────────────────

const today = format(new Date(), 'yyyy-MM-dd');
const lastMonth = format(
  new Date(new Date().setMonth(new Date().getMonth() - 1)),
  'yyyy-MM-dd',
);

const SAMPLE_INCOME: IncomeEntry[] = [
  {
    id: 'inc_demo_1',
    date: today,
    amount: 5000,
    source: 'Acme Corp',
    categoryId: 'sys_inc_1',
    description: 'Monthly retainer payment',
  },
  {
    id: 'inc_demo_2',
    date: lastMonth,
    amount: 8500,
    source: 'TechStart Ltd',
    categoryId: 'sys_inc_2',
    description: 'Q1 project delivery milestone',
  },
  {
    id: 'inc_demo_3',
    date: today,
    amount: 2000,
    source: 'Freelance Client',
    categoryId: 'sys_inc_3',
    description: 'UI design services',
  },
];

const SAMPLE_EXPENSES: ExpenseEntry[] = [
  {
    id: 'exp_demo_1',
    date: today,
    amount: 3200,
    categoryId: 'sys_exp_1',
    description: 'March staff salaries',
  },
  {
    id: 'exp_demo_2',
    date: today,
    amount: 1500,
    categoryId: 'sys_exp_2',
    description: 'Office rent - March',
  },
  {
    id: 'exp_demo_3',
    date: lastMonth,
    amount: 185,
    categoryId: 'sys_exp_3',
    description: 'Electricity bill',
  },
  {
    id: 'exp_demo_4',
    date: lastMonth,
    amount: 1200,
    categoryId: 'sys_exp_4',
    description: 'External consultant payment',
  },
];

// ─── Slice ────────────────────────────────────────────────────────────────────

type AccountingState = {
  categories: Category[];
  income: IncomeEntry[];
  expenses: ExpenseEntry[];
};

const initialState: AccountingState = {
  categories: DEFAULT_CATEGORIES,
  income: SAMPLE_INCOME,
  expenses: SAMPLE_EXPENSES,
};

const accountingSlice = createSlice({
  name: 'accounting',
  initialState,
  reducers: {
    // Category
    addCategory: (state, action: PayloadAction<Category>) => {
      state.categories.push(action.payload);
    },
    updateCategory: (state, action: PayloadAction<Category>) => {
      const idx = state.categories.findIndex(c => c.id === action.payload.id);
      if (idx !== -1) {
        state.categories[idx] = action.payload;
      }
    },
    softDeleteCategory: (state, action: PayloadAction<string>) => {
      const idx = state.categories.findIndex(c => c.id === action.payload);
      if (idx !== -1) {
        state.categories[idx].isDeleted = true;
      }
    },
    // Income
    addIncome: (state, action: PayloadAction<IncomeEntry>) => {
      state.income.unshift(action.payload);
    },
    updateIncome: (state, action: PayloadAction<IncomeEntry>) => {
      const idx = state.income.findIndex(i => i.id === action.payload.id);
      if (idx !== -1) {
        state.income[idx] = action.payload;
      }
    },
    deleteIncome: (state, action: PayloadAction<string>) => {
      state.income = state.income.filter(i => i.id !== action.payload);
    },
    // Expense
    addExpense: (state, action: PayloadAction<ExpenseEntry>) => {
      state.expenses.unshift(action.payload);
    },
    updateExpense: (state, action: PayloadAction<ExpenseEntry>) => {
      const idx = state.expenses.findIndex(e => e.id === action.payload.id);
      if (idx !== -1) {
        state.expenses[idx] = action.payload;
      }
    },
    deleteExpense: (state, action: PayloadAction<string>) => {
      state.expenses = state.expenses.filter(e => e.id !== action.payload);
    },
  },
});

export const {
  addCategory,
  updateCategory,
  softDeleteCategory,
  addIncome,
  updateIncome,
  deleteIncome,
  addExpense,
  updateExpense,
  deleteExpense,
} = accountingSlice.actions;

export default accountingSlice.reducer;
