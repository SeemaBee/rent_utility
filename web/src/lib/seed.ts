import { format, subMonths } from 'date-fns';
import type { Category, IncomeEntry, ExpenseEntry, InvestmentEntry } from '../types';

const today = format(new Date(), 'yyyy-MM-dd');
const m1 = format(subMonths(new Date(), 1), 'yyyy-MM-dd');
const m2 = format(subMonths(new Date(), 2), 'yyyy-MM-dd');
const m3 = format(subMonths(new Date(), 3), 'yyyy-MM-dd');

export const DEFAULT_CATEGORIES: Category[] = [
  { id: 'sys_inc_1', name: 'Client Payment', type: 'income', description: 'Payments received from clients', isSystem: true, isDeleted: false, createdAt: '2024-01-01' },
  { id: 'sys_inc_2', name: 'Project Revenue', type: 'income', description: 'Revenue from project deliverables', isSystem: true, isDeleted: false, createdAt: '2024-01-01' },
  { id: 'sys_inc_3', name: 'Service Income', type: 'income', description: 'Income from services rendered', isSystem: true, isDeleted: false, createdAt: '2024-01-01' },
  { id: 'sys_inc_4', name: 'Consulting Fee', type: 'income', description: 'Consulting and advisory fees', isSystem: true, isDeleted: false, createdAt: '2024-01-01' },
  { id: 'sys_inc_5', name: 'Other Income', type: 'income', description: 'Miscellaneous income sources', isSystem: true, isDeleted: false, createdAt: '2024-01-01' },
  { id: 'sys_exp_1', name: 'Salaries', type: 'expense', description: 'Employee salaries and wages', isSystem: true, isDeleted: false, createdAt: '2024-01-01' },
  { id: 'sys_exp_2', name: 'Rent', type: 'expense', description: 'Office and facility rent', isSystem: true, isDeleted: false, createdAt: '2024-01-01' },
  { id: 'sys_exp_3', name: 'Electricity Bills', type: 'expense', description: 'Electricity and utility bills', isSystem: true, isDeleted: false, createdAt: '2024-01-01' },
  { id: 'sys_exp_4', name: 'Consultant Payments', type: 'expense', description: 'Payments to external consultants', isSystem: true, isDeleted: false, createdAt: '2024-01-01' },
  { id: 'sys_exp_5', name: 'Miscellaneous', type: 'expense', description: 'Other miscellaneous expenses', isSystem: true, isDeleted: false, createdAt: '2024-01-01' },
  { id: 'sys_exp_6', name: 'Stock Investments', type: 'investment', description: 'Investments in stocks and shares', isSystem: true, isDeleted: false, createdAt: '2024-01-01' },
  { id: 'sys_exp_7', name: 'Equipment', type: 'investment', description: 'Investments in equipment and machinery', isSystem: true, isDeleted: false, createdAt: '2024-01-01' },
  { id: 'sys_exp_8', name: 'Real Estate', type: 'investment', description: 'Investments in real estate properties', isSystem: true, isDeleted: false, createdAt: '2024-01-01' },
];

export const SAMPLE_INCOME: IncomeEntry[] = [
  { id: 'inc_d1', date: today, amount: 5000, source: 'Acme Corp', categoryId: 'sys_inc_1', description: 'Monthly retainer payment', createdAt: today },
  { id: 'inc_d2', date: m1, amount: 8500, source: 'TechStart Ltd', categoryId: 'sys_inc_2', description: 'Q1 project delivery milestone', createdAt: m1 },
  { id: 'inc_d3', date: today, amount: 2000, source: 'Freelance Client', categoryId: 'sys_inc_3', description: 'UI design services', createdAt: today },
  { id: 'inc_d4', date: m2, amount: 3500, source: 'Global Tech', categoryId: 'sys_inc_4', description: 'Strategy consulting', createdAt: m2 },
  { id: 'inc_d5', date: m1, amount: 1200, source: 'Startup Inc', categoryId: 'sys_inc_1', description: 'Retainer – April', createdAt: m1 },
  { id: 'inc_d6', date: m3, amount: 4200, source: 'Beta Corp', categoryId: 'sys_inc_2', description: 'Phase 2 delivery', createdAt: m3 },
];

export const SAMPLE_EXPENSES: ExpenseEntry[] = [
  { id: 'exp_d1', date: today, amount: 3200, categoryId: 'sys_exp_1', description: 'March staff salaries', createdAt: today },
  { id: 'exp_d2', date: today, amount: 1500, categoryId: 'sys_exp_2', description: 'Office rent – March', createdAt: today },
  { id: 'exp_d3', date: m1, amount: 185, categoryId: 'sys_exp_3', description: 'Electricity bill', createdAt: m1 },
  { id: 'exp_d4', date: m1, amount: 1200, categoryId: 'sys_exp_4', description: 'External consultant payment', createdAt: m1 },
  { id: 'exp_d5', date: m2, amount: 450, categoryId: 'sys_exp_5', description: 'Office supplies', createdAt: m2 },
  { id: 'exp_d6', date: m2, amount: 2800, categoryId: 'sys_exp_1', description: 'February salaries', createdAt: m2 },
  { id: 'exp_d7', date: m3, amount: 130, categoryId: 'sys_exp_3', description: 'Internet bill', createdAt: m3 },
  { id: 'exp_d8', date: m3, amount: 900, categoryId: 'sys_exp_4', description: 'Freelancer – design work', createdAt: m3 },
];

export const SAMPLE_INVESTMENT: InvestmentEntry[] = [
  {
    id: 'inv_d1',
    date: today,
    amount: 4200,
    source: 'Seed Funding',
    categoryId: 'sys_exp_6',
    description: 'Equity investment purchase',
    createdAt: today,
  },
  {
    id: 'inv_d2',
    date: m1,
    amount: 1800,
    source: 'Equipment Capital',
    categoryId: 'sys_exp_6',
    description: 'Purchased new production equipment',
    createdAt: m1,
  },
];
