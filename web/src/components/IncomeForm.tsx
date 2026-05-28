'use client';

import { useState, useEffect, type FormEvent } from 'react';
import { format } from 'date-fns';
import { useAccounting } from '../context/AccountingContext';
import type { IncomeEntry } from '../types';

interface Props {
  editItem?: IncomeEntry | null;
  onDone: () => void;
}

export default function IncomeForm({ editItem, onDone }: Props) {
  const { categories, addIncome, updateIncome } = useAccounting();
  const incomeCategories = categories.filter(c => c.type === 'income' && !c.isDeleted);

  const today = format(new Date(), 'yyyy-MM-dd');

  const [amount,      setAmount]      = useState('');
  const [date,        setDate]        = useState(today);
  const [source,      setSource]      = useState('');
  const [categoryId,  setCategoryId]  = useState(incomeCategories[0]?.id ?? '');
  const [description, setDescription] = useState('');
  const [errors,      setErrors]      = useState<Record<string, string>>({});

  useEffect(() => {
    if (editItem) {
      setAmount(String(editItem.amount));
      setDate(editItem.date);
      setSource(editItem.source);
      setCategoryId(editItem.categoryId);
      setDescription(editItem.description);
    } else {
      setAmount(''); setDate(today); setSource('');
      setCategoryId(incomeCategories[0]?.id ?? ''); setDescription('');
    }
    setErrors({});
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [editItem]);

  const validate = () => {
    const e: Record<string, string> = {};
    const num = parseFloat(amount);
    if (!amount || isNaN(num) || num <= 0) e.amount = 'Enter a valid positive amount.';
    if (!date) e.date = 'Date is required.';
    if (!source.trim()) e.source = 'Source is required.';
    if (!categoryId) e.categoryId = 'Please select a category.';
    return e;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    const data = { date, amount: parseFloat(amount), source: source.trim(), categoryId, description: description.trim() };
    if (editItem) {
      updateIncome({ ...editItem, ...data });
    } else {
      addIncome(data);
    }
    onDone();
  };

  const field = (label: string, err?: string, children: React.ReactNode = null) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {children}
      {err && <p className="mt-1 text-xs text-danger">{err}</p>}
    </div>
  );

  const inputCls = (err?: string) =>
    `w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary ${err ? 'border-danger' : 'border-gray-300'}`;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        {field('Amount (USD) *', errors.amount,
          <input type="number" step="0.01" min="0" value={amount} onChange={e => setAmount(e.target.value)}
            placeholder="0.00" className={inputCls(errors.amount)} />
        )}
        {field('Date *', errors.date,
          <input type="date" value={date} onChange={e => setDate(e.target.value)}
            className={inputCls(errors.date)} />
        )}
      </div>

      {field('Source (Client / Project) *', errors.source,
        <input value={source} onChange={e => setSource(e.target.value)}
          placeholder="e.g. Acme Corp, Project Alpha"
          className={inputCls(errors.source)} />
      )}

      {field('Category *', errors.categoryId,
        <select value={categoryId} onChange={e => setCategoryId(e.target.value)}
          className={inputCls(errors.categoryId)}>
          <option value="">Select category...</option>
          {incomeCategories.map(c => (
            <option key={c.id} value={c.id}>{c.name}</option>
          ))}
        </select>
      )}

      {field('Notes (optional)',
        undefined,
        <textarea value={description} onChange={e => setDescription(e.target.value)}
          rows={2} placeholder="Additional notes"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary resize-none" />
      )}

      <div className="flex gap-3 pt-1">
        <button type="submit"
          className="flex-1 bg-success text-white py-2 rounded-lg text-sm font-medium hover:bg-success/90 transition-colors">
          {editItem ? 'Update Income' : 'Add Income'}
        </button>
        <button type="button" onClick={onDone}
          className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
}
