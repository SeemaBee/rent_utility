'use client';

import { useState, useEffect, type FormEvent } from 'react';
import { format } from 'date-fns';
import { useAccounting } from '../context/AccountingContext';
import type { ExpenseEntry } from '../types';

interface Props {
  editItem?: ExpenseEntry | null;
  onDone: () => void;
}

export default function ExpenseForm({ editItem, onDone }: Props) {
  const { categories, addExpense, updateExpense } = useAccounting();
  const expCategories = categories.filter(c => c.type === 'expense' && !c.isDeleted);

  const today = format(new Date(), 'yyyy-MM-dd');

  const [amount,      setAmount]      = useState('');
  const [date,        setDate]        = useState(today);
  const [categoryId,  setCategoryId]  = useState(expCategories[0]?.id ?? '');
  const [description, setDescription] = useState('');
  const [errors,      setErrors]      = useState<Record<string, string>>({});

  useEffect(() => {
    if (editItem) {
      setAmount(String(editItem.amount));
      setDate(editItem.date);
      setCategoryId(editItem.categoryId);
      setDescription(editItem.description);
    } else {
      setAmount(''); setDate(today);
      setCategoryId(expCategories[0]?.id ?? ''); setDescription('');
    }
    setErrors({});
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editItem]);

  const validate = () => {
    const e: Record<string, string> = {};
    const num = parseFloat(amount);
    if (!amount || isNaN(num) || num <= 0) e.amount = 'Enter a valid positive amount.';
    if (!date) e.date = 'Date is required.';
    if (!categoryId) e.categoryId = 'Please select a category.';
    return e;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const data = { date, amount: parseFloat(amount), categoryId, description: description.trim() };
    if (editItem) {
      updateExpense({ ...editItem, ...data });
    } else {
      addExpense(data);
    }
    onDone();
  };

  const inputCls = (err?: string) =>
    `w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary ${err ? 'border-danger' : 'border-gray-300'}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Amount (USD) *</label>
          <input type="number" step="0.01" min="0" value={amount} onChange={e => setAmount(e.target.value)}
            placeholder="0.00" className={inputCls(errors.amount)} />
          {errors.amount && <p className="mt-1 text-xs text-danger">{errors.amount}</p>}
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Date *</label>
          <input type="date" value={date} onChange={e => setDate(e.target.value)}
            className={inputCls(errors.date)} />
          {errors.date && <p className="mt-1 text-xs text-danger">{errors.date}</p>}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
        <select value={categoryId} onChange={e => setCategoryId(e.target.value)}
          className={inputCls(errors.categoryId)}>
          <option value="">Select category...</option>
          {expCategories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
        {errors.categoryId && <p className="mt-1 text-xs text-danger">{errors.categoryId}</p>}
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description (optional)</label>
        <textarea value={description} onChange={e => setDescription(e.target.value)}
          rows={2} placeholder="What was this expense for?"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary resize-none" />
      </div>

      <div className="flex gap-3 pt-1">
        <button type="submit"
          className="flex-1 bg-danger text-white py-2 rounded-lg text-sm font-medium hover:bg-danger/90 transition-colors">
          {editItem ? 'Update Expense' : 'Add Expense'}
        </button>
        <button type="button" onClick={onDone}
          className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
}
