'use client';

import { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, Search, TrendingUp } from 'lucide-react';
import { useAccounting } from '../../context/AccountingContext';
import Modal from '../../components/Modal';
import IncomeForm from '../../components/IncomeForm';
import { formatCurrency, formatDate } from '../../lib/utils';
import type { IncomeEntry } from '../../types';

export default function IncomePage() {
  const { income, categories, totalIncome, deleteIncome, getCategoryName } = useAccounting();

  const [search,    setSearch]    = useState('');
  const [catFilter, setCatFilter] = useState('all');
  const [showModal, setShowModal] = useState(false);
  const [editItem,  setEditItem]  = useState<IncomeEntry | null>(null);

  const incCats = useMemo(() => categories.filter(c => c.type === 'income' && !c.isDeleted), [categories]);

  const filtered = useMemo(() => {
    const q = search.toLowerCase();
    return income.filter(e => {
      const matchSearch = !q || e.source.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        getCategoryName(e.categoryId).toLowerCase().includes(q);
      const matchCat = catFilter === 'all' || e.categoryId === catFilter;
      return matchSearch && matchCat;
    }).sort((a, b) => b.date.localeCompare(a.date));
  }, [income, search, catFilter, getCategoryName]);

  const filteredTotal = useMemo(() => filtered.reduce((s, e) => s + e.amount, 0), [filtered]);

  const openAdd  = () => { setEditItem(null); setShowModal(true); };
  const openEdit = (item: IncomeEntry) => { setEditItem(item); setShowModal(true); };
  const closeModal = () => { setShowModal(false); setEditItem(null); };

  const handleDelete = (id: string) => {
    if (confirm('Delete this income entry?')) deleteIncome(id);
  };

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-700">Income</h1>
          <p className="text-gray-500 text-sm mt-0.5">Track and manage all income entries</p>
        </div>
        <button onClick={openAdd}
          className="flex items-center gap-2 bg-success text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-success/90 transition-colors shadow-sm">
          <Plus className="w-4 h-4" /> Add Income
        </button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 col-span-1">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-green-50 rounded-xl"><TrendingUp className="w-5 h-5 text-success" /></div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Total Income</p>
              <p className="text-xl font-bold text-success">{formatCurrency(totalIncome)}</p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 font-medium mb-1">Filtered Total</p>
          <p className="text-xl font-bold text-navy-700">{formatCurrency(filteredTotal)}</p>
          <p className="text-xs text-gray-400">{filtered.length} of {income.length} entries</p>
        </div>
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
          <p className="text-xs text-gray-500 font-medium mb-1">Categories</p>
          <p className="text-xl font-bold text-navy-700">{incCats.length}</p>
          <p className="text-xs text-gray-400">income categories</p>
        </div>
      </div>

      {/* Filters */}
      <div className="flex gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search by source, category, notes..."
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-success/30 focus:border-success"
          />
        </div>
        <select
          value={catFilter}
          onChange={e => setCatFilter(e.target.value)}
          className="border border-gray-300 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-success/30 focus:border-success bg-white">
          <option value="all">All Categories</option>
          {incCats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              {['Date', 'Source', 'Category', 'Amount', 'Notes', 'Actions'].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="text-center text-gray-400 py-12 text-sm">
                  No income entries found. Click &quot;Add Income&quot; to get started.
                </td>
              </tr>
            ) : (
              filtered.map(row => (
                <tr key={row.id} className="hover:bg-gray-50/50 transition-colors group">
                  <td className="px-4 py-3 text-gray-600 whitespace-nowrap">{formatDate(row.date)}</td>
                  <td className="px-4 py-3 font-medium text-gray-800">{row.source}</td>
                  <td className="px-4 py-3">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-50 text-success border border-green-100">
                      {getCategoryName(row.categoryId)}
                    </span>
                  </td>
                  <td className="px-4 py-3 font-semibold text-success whitespace-nowrap">
                    +{formatCurrency(row.amount)}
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

      {/* Modal */}
      <Modal isOpen={showModal} onClose={closeModal}
        title={editItem ? 'Edit Income Entry' : 'Add Income Entry'}>
        <IncomeForm editItem={editItem} onDone={closeModal} />
      </Modal>
    </div>
  );
}
