'use client';

import { useState, useEffect, type FormEvent } from 'react';
import { useAccounting } from '../context/AccountingContext';
import type { Category, CategoryType } from '../types';

interface Props {
  editItem?: Category | null;
  onDone: () => void;
}

export default function CategoryForm({ editItem, onDone }: Props) {
  const { addCategory, updateCategory } = useAccounting();
  const [name,        setName]        = useState('');
  const [type,        setType]        = useState<CategoryType>('expense');
  const [description, setDescription] = useState('');
  const [error,       setError]       = useState('');

  useEffect(() => {
    if (editItem) {
      setName(editItem.name);
      setType(editItem.type);
      setDescription(editItem.description);
    } else {
      setName(''); setType('expense'); setDescription('');
    }
    setError('');
  }, [editItem]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) { setError('Category name is required.'); return; }
    if (editItem) {
      updateCategory({ ...editItem, name: name.trim(), type, description: description.trim() });
    } else {
      addCategory({ name: name.trim(), type, description: description.trim() });
    }
    onDone();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Category Name *</label>
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          placeholder="e.g. Marketing, Office Supplies"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary"
        />
        {error && <p className="mt-1 text-xs text-danger">{error}</p>}
      </div>

      {/* Type */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Type *</label>
        <div className="flex gap-3">
          {(['income', 'expense', 'investment'] as CategoryType[]).map(t => (
            <label key={t} className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                value={t}
                checked={type === t}
                onChange={() => setType(t)}
                className="accent-primary"
              />
              <span className="text-sm capitalize">{t}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Description */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Description (optional)</label>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          rows={3}
          placeholder="Brief description of this category"
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary resize-none"
        />
      </div>

      {/* Actions */}
      <div className="flex gap-3 pt-1">
        <button
          type="submit"
          className="flex-1 bg-primary text-white py-2 rounded-lg text-sm font-medium hover:bg-primary/90 transition-colors">
          {editItem ? 'Update Category' : 'Save Category'}
        </button>
        <button
          type="button"
          onClick={onDone}
          className="flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
          Cancel
        </button>
      </div>
    </form>
  );
}
