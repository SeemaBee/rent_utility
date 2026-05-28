/**
 * Accounting API layer
 *
 * Currently uses local stub responses (MVP mode).
 * Replace each TODO comment with a real axios call when the backend is ready.
 *
 * Endpoint conventions:
 *   POST   /api/accounting/categories
 *   PUT    /api/accounting/categories/:id
 *   DELETE /api/accounting/categories/:id
 *   POST   /api/accounting/income
 *   PUT    /api/accounting/income/:id
 *   DELETE /api/accounting/income/:id
 *   POST   /api/accounting/expenses
 *   PUT    /api/accounting/expenses/:id
 *   DELETE /api/accounting/expenses/:id
 */

import {
  Category,
  ExpenseEntry,
  IncomeEntry,
} from '../../store/slices/accountingSlice';

type ApiResponse<T> = {
  data: T;
  message: string;
};

// ─── Category API ─────────────────────────────────────────────────────────────

export const createCategoryApi = async (
  data: Omit<Category, 'id' | 'isSystem' | 'isDeleted'>,
): Promise<ApiResponse<Category>> => {
  // TODO: return apiClient.post('/accounting/categories', data);
  return {
    data: {
      ...data,
      id: `cat_${Date.now()}`,
      isSystem: false,
      isDeleted: false,
    },
    message: 'Category created successfully',
  };
};

export const updateCategoryApi = async (
  data: Category,
): Promise<ApiResponse<Category>> => {
  // TODO: return apiClient.put(`/accounting/categories/${data.id}`, data);
  return {data, message: 'Category updated successfully'};
};

export const deleteCategoryApi = async (
  id: string,
): Promise<ApiResponse<{id: string}>> => {
  // TODO: return apiClient.delete(`/accounting/categories/${id}`);
  return {data: {id}, message: 'Category deleted successfully'};
};

// ─── Income API ───────────────────────────────────────────────────────────────

export const createIncomeApi = async (
  data: Omit<IncomeEntry, 'id'>,
): Promise<ApiResponse<IncomeEntry>> => {
  // TODO: return apiClient.post('/accounting/income', data);
  return {
    data: {...data, id: `inc_${Date.now()}`},
    message: 'Income entry added successfully',
  };
};

export const updateIncomeApi = async (
  data: IncomeEntry,
): Promise<ApiResponse<IncomeEntry>> => {
  // TODO: return apiClient.put(`/accounting/income/${data.id}`, data);
  return {data, message: 'Income entry updated successfully'};
};

export const deleteIncomeApi = async (
  id: string,
): Promise<ApiResponse<{id: string}>> => {
  // TODO: return apiClient.delete(`/accounting/income/${id}`);
  return {data: {id}, message: 'Income entry deleted successfully'};
};

// ─── Expense API ──────────────────────────────────────────────────────────────

export const createExpenseApi = async (
  data: Omit<ExpenseEntry, 'id'>,
): Promise<ApiResponse<ExpenseEntry>> => {
  // TODO: return apiClient.post('/accounting/expenses', data);
  return {
    data: {...data, id: `exp_${Date.now()}`},
    message: 'Expense entry added successfully',
  };
};

export const updateExpenseApi = async (
  data: ExpenseEntry,
): Promise<ApiResponse<ExpenseEntry>> => {
  // TODO: return apiClient.put(`/accounting/expenses/${data.id}`, data);
  return {data, message: 'Expense entry updated successfully'};
};

export const deleteExpenseApi = async (
  id: string,
): Promise<ApiResponse<{id: string}>> => {
  // TODO: return apiClient.delete(`/accounting/expenses/${id}`);
  return {data: {id}, message: 'Expense entry deleted successfully'};
};
