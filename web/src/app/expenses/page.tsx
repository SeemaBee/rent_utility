'use client';

import { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, Search, TrendingDown } from 'lucide-react';
import { useAccounting } from '../../context/AccountingContext';
import Modal from '../../components/Modal';
import ExpenseForm from '../../components/ExpenseForm';
import { formatCurrency, formatDate } from '../../lib/utils';
import type { ExpenseEntry } from '../../types';

export default function ExpensesPage() {
  const { expenses, categories, totalExpenses, deleteExpense, getCategoryName } = useAccounting();

  const [search,    setSearch]    = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editItem,  setEditItem]  = useState<ExpenseEntry | null>(null);

  const expCats = useMemo(() => categories.filter(c => c.type === 'expense' && !c.isDeleted), [categories]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return expenses.filter(e => {
      const matchSearch = !q ||
        e.description.toLowerCase().includes(q) ||
        getCategoryName(e.categoryId).toLowerCase().includes(q);
      const matchCat = catFilter === 'all' || e.categoryId === catFilter;
      return matchSearch && matchCat;
    }).sort((a, b) => b.date.localeCompare(a.date));
  }, [expenses, search, catFilter, getCategoryName]);

  const filteredTotal = useMemo(() => filtered.reduce((s, e) => s + e.amount, 0), [filtered]);

  // Category totals for top-spender insight
  const topCategories = useMemo(() => {
    const map = new Map<string, number>();
    expenses.forEach(e => map.set(e.categoryId, (map.get(e.categoryId) ?? 0) + e.amount));
    return Array.from(map.entries())
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3)
      .map(([id, total]) => ({ name: getCategoryName(id), total }));
  }, [expenses, getCategoryName]);

  const openAdd  = () => { setEditItem(null); setShowModal(true); };
  const openEdit = (item: ExpenseEntry) => { setEditItem(item); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setEditItem(null); };
  const handleDelete = (id: string) => { if (confirm('Delete this expense entry?')) deleteExpense(id); };

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-700">Expenses</h1>
          <p className="text-gray-500 text-sm mt-0.5">Track and manage all expense entries</p>
        </div>
        <button onClick={openAdd}
          className="flex items-center gap-2 bg-danger text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-danger/90 transition-colors shadow-sm">
          <Plus className="w-4 h-4" /> Add Expense
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-red-50 rounded-xl"><TrendingDown className="w-5 h-5 text-danger" /></div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Total Expenses</p>
              <p className="text-xl font-bold text-danger">{formatCurrency(totalExpenses)}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 font-medium mb-1">Filtered Total</p>
          <p className="text-xl font-bold text-navy-700">{formatCurrency(filteredTotal)}</p>
          <p className="text-xs text-gray-400">{filtered.length} of {expenses.length} entries</p>
        </div>
        {topCategories.map(c => (
          <div key={c.name} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <p className="text-xs text-gray-500 font-medium mb-1 truncate">{c.name}</p>
            <p className="text-xl font-bold text-danger">{formatCurrency(c.total)}</p>
            <p className="text-xs text-gray-400">top category</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by category, description..."
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-danger/30 focus:border-danger"
          />
        </div>
        <select
          value={catFilter}
          onChange={e => setCatFilter(e.target.value)}
          className="border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none bg-white">
          <option value="all">All Categories</option>
          {expCats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              {['Date', 'Category', 'Amount', 'Description', 'Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center text-gray-400 py-12 text-sm">
                  No expense entries found. Click &quot;Add Expense&quot; to get started.
                </td>
              </tr>
            ) : (
              filtered.map(row => (
                <tr key={row.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{formatDate(row.date)}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-50 text-danger border border-red-100">
                      {getCategoryName(row.categoryId)}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-danger whitespace-nowrap">
                    -{formatCurrency(row.amount)}
                  </td>
                  <td className="px-4 py-3 text-gray-400 max-w-xs truncate">{row.description || '—'}</td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => openEdit(row)}
                        className="p-1.5 rounded-lg text-navy-700 hover:bg-navy-50 transition-colors">
                        <Pencil className="w-3.5 h-3.5" />
                      </button>
                      <button onClick={() => handleDelete(row.id)}
                        className="p-1.5 rounded-lg text-danger hover:bg-red-50 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Modal isOpen={showModal} onClose={closeModal}
        title={editItem ? 'Edit Expense Entry' : 'Add Expense Entry'}>
        <ExpenseForm editItem={editItem} onDone={closeModal} />
      </Modal>
    </div>
  );
}
