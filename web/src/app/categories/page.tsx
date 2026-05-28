'use client';

import { useState, useMemo } from 'react';
import { Plus, Pencil, Trash2, Search, Tag, ShieldCheck, Eye, EyeOff } from 'lucide-react';
import { useAccounting } from '../../context/AccountingContext';
import Modal from '../../components/Modal';
import CategoryForm from '../../components/CategoryForm';
import type { Category, CategoryType } from '../../types';
import clsx from 'clsx';

type FilterType = 'all' | CategoryType;

export default function CategoriesPage() {
  const { categories, deleteCategory, isCategoryInUse } = useAccounting();

  const [filter, setFilter] = useState<FilterType>('all');
  const [search, setSearch] = useState('');
  const [showDeleted, setShowDeleted] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<Category | null>(null);

  const active = useMemo(() => categories.filter(c => !c.isDeleted), [categories]);
  const deleted = useMemo(() => categories.filter(c => c.isDeleted), [categories]);

  const visible = useMemo(() => {
    let list = showDeleted ? deleted : active;
    if (filter !== 'all') list = list.filter(c => c.type === filter);
    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(c => c.name.toLowerCase().includes(q) || c.description.toLowerCase().includes(q));
    }
    return list;
  }, [active, deleted, showDeleted, filter, search]);

  const openAdd = () => { setEditItem(null); setShowModal(true); };
  const openEdit = (c: Category) => { setEditItem(c); setShowModal(true); };
  const close = () => { setShowModal(false); setEditItem(null); };

  const handleDelete = (cat: Category) => {
    if (cat.isSystem) {
      alert(`"${cat.name}" is a system category and cannot be deleted.`);
      return;
    }
    const inUse = isCategoryInUse(cat.id);
    const msg = inUse
      ? `"${cat.name}" is linked to existing entries. It will be soft-deleted and hidden from new entries. Continue?`
      : `Delete category "${cat.name}"?`;
    if (confirm(msg)) deleteCategory(cat.id);
  };

  const FILTERS: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Income', value: 'income' },
    { label: 'Expense', value: 'expense' },
    { label: 'Investment', value: 'investment' },
  ];

  return (
    <div className="p-6 space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-navy-700">Categories</h1>
          <p className="text-gray-500 text-sm mt-0.5">
            {active.length} active · {deleted.length} archived
          </p>
        </div>
        <button onClick={openAdd}
          className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-primary/90 transition-colors shadow-sm">
          <Plus className="w-4 h-4" /> New Category
        </button>
      </div>

      {/* Summary chips */}
      <div className="flex gap-3">
        <div className="bg-white border border-gray-100 rounded-xl px-4 py-2 shadow-sm flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-success" />
          <span className="text-sm text-gray-700">{active.filter(c => c.type === 'income').length} Income</span>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl px-4 py-2 shadow-sm flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-danger" />
          <span className="text-sm text-gray-700">{active.filter(c => c.type === 'expense').length} Expense</span>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl px-4 py-2 shadow-sm flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-500" />
          <span className="text-sm text-gray-700">{active.filter(c => c.type === 'investment').length} Investment</span>
        </div>
        <div className="bg-white border border-gray-100 rounded-xl px-4 py-2 shadow-sm flex items-center gap-2">
          <ShieldCheck className="w-3.5 h-3.5 text-navy-400" />
          <span className="text-sm text-gray-700">{active.filter(c => c.isSystem).length} System</span>
        </div>
      </div>

      {/* Filters row */}
      <div className="flex gap-3 flex-wrap items-center">
        {/* Type tabs */}
        <div className="flex bg-gray-100 rounded-xl p-1 gap-1">
          {FILTERS.map(f => (
            <button key={f.value} onClick={() => setFilter(f.value)}
              className={clsx(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-colors',
                filter === f.value ? 'bg-white text-navy-700 shadow-sm' : 'text-gray-500 hover:text-gray-700',
              )}>
              {f.label}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search categories..."
            className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          />
        </div>

        {/* Toggle deleted */}
        {deleted.length > 0 && (
          <button onClick={() => setShowDeleted(p => !p)}
            className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-gray-700 border border-gray-200 rounded-xl px-3 py-2 bg-white transition-colors">
            {showDeleted ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            {showDeleted ? 'Hide archived' : `Show archived (${deleted.length})`}
          </button>
        )}
      </div>

      {/* Category grid */}
      {visible.length === 0 ? (
        <div className="text-center py-16 text-gray-400 text-sm">
          No categories found. Click &quot;New Category&quot; to create one.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {visible.map(cat => (
            <div key={cat.id}
              className={clsx(
                'bg-white rounded-2xl p-4 shadow-sm border transition-all',
                cat.isDeleted ? 'border-amber-100 opacity-60' : 'border-gray-100 hover:border-gray-200',
              )}>
              <div className="flex items-start gap-3">
                {/* Icon */}
                <div className={clsx(
                  'p-2.5 rounded-xl shrink-0',
                  cat.type === 'income' ? 'bg-green-50' : cat.type === 'expense' ? 'bg-red-50' : 'bg-blue-50',
                )}>
                  <Tag className={clsx('w-4 h-4', cat.type === 'income' ? 'text-success' : 'text-danger')} />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-800 text-sm truncate">{cat.name}</p>
                  {cat.description && (
                    <p className="text-xs text-gray-400 mt-0.5 line-clamp-2">{cat.description}</p>
                  )}

                  {/* Badges */}
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    <span className={clsx(
                      'inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium',
                      cat.type === 'income'
                        ? 'bg-green-50 text-success border border-green-100'
                        : cat.type === 'expense'
                          ? 'bg-red-50 text-danger border border-red-100'
                          : 'bg-blue-50 text-blue-600 border border-blue-100',
                    )}>
                      {cat.type === 'income' ? 'Income' : cat.type === 'expense' ? 'Expense' : 'Investment'}
                    </span>
                    {cat.isSystem && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-navy-50 text-navy-400 border border-navy-100">
                        <ShieldCheck className="w-2.5 h-2.5" /> System
                      </span>
                    )}
                    {cat.isDeleted && (
                      <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-100">
                        Archived
                      </span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                {!cat.isDeleted && (
                  <div className="flex gap-1 shrink-0">
                    <button onClick={() => openEdit(cat)}
                      className="p-1.5 rounded-lg text-navy-700 hover:bg-navy-50 transition-colors">
                      <Pencil className="w-3.5 h-3.5" />
                    </button>
                    {!cat.isSystem && (
                      <button onClick={() => handleDelete(cat)}
                        className="p-1.5 rounded-lg text-danger hover:bg-red-50 transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal isOpen={showModal} onClose={close}
        title={editItem ? 'Edit Category' : 'New Category'}>
        <CategoryForm editItem={editItem} onDone={close} />
      </Modal>
    </div>
  );
}
