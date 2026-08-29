'use client';

import { createClient } from '@/lib/supabase/client';
import { useEffect, useState, useCallback } from 'react';
import type { Category } from '@/lib/types';
import { Plus, Pencil, Trash2, GripVertical, Loader2, X, Eye, EyeOff } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export function CategoriesManager() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Category | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [draggedId, setDraggedId] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    const supabase = createClient();
    const { data } = await supabase.from('categories').select('*').order('sort_order');
    setCategories(data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this category? All menu items in it will also be deleted.')) return;
    const supabase = createClient();
    const { error } = await supabase.from('categories').delete().eq('id', id);
    if (error) {
      toast.error('Failed to delete category');
      return;
    }
    toast.success('Category deleted');
    loadData();
  };

  const toggleVisible = async (cat: Category) => {
    const supabase = createClient();
    const { error } = await supabase.from('categories').update({ is_visible: !cat.is_visible }).eq('id', cat.id);
    if (error) {
      toast.error('Failed to update category');
      return;
    }
    loadData();
  };

  const handleDragStart = (id: string) => setDraggedId(id);

  const handleDragOver = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!draggedId || draggedId === targetId) return;
    const draggedIndex = categories.findIndex((c) => c.id === draggedId);
    const targetIndex = categories.findIndex((c) => c.id === targetId);
    if (draggedIndex === -1 || targetIndex === -1) return;
    const reordered = [...categories];
    const [moved] = reordered.splice(draggedIndex, 1);
    reordered.splice(targetIndex, 0, moved);
    setCategories(reordered);
  };

  const handleDragEnd = async () => {
    setDraggedId(null);
    const supabase = createClient();
    const updates = categories.map((cat, idx) =>
      supabase.from('categories').update({ sort_order: idx + 1 }).eq('id', cat.id)
    );
    await Promise.all(updates);
    toast.success('Order saved');
  };

  if (loading) {
    return <div className="flex h-64 items-center justify-center text-muted-foreground">Loading...</div>;
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-espresso">Categories</h1>
          <p className="text-sm text-muted-foreground">{categories.length} categories — drag to reorder</p>
        </div>
        <button
          onClick={() => { setEditing(null); setShowForm(true); }}
          className="inline-flex items-center gap-2 rounded-lg bg-gold-gradient px-4 py-2.5 text-sm font-semibold text-espresso shadow-sm transition-all hover:brightness-110 active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Add New Category
        </button>
      </div>

      <div className="space-y-2">
        {categories.length === 0 ? (
          <div className="rounded-xl border border-border bg-card p-12 text-center text-sm text-muted-foreground">
            No categories yet. Click "Add New Category" to create one.
          </div>
        ) : (
          categories.map((cat) => (
            <div
              key={cat.id}
              draggable
              onDragStart={() => handleDragStart(cat.id)}
              onDragOver={(e) => handleDragOver(e, cat.id)}
              onDragEnd={handleDragEnd}
              className={cn(
                'flex items-center gap-3 rounded-xl border border-border bg-card p-4 shadow-sm transition-all',
                draggedId === cat.id && 'opacity-50'
              )}
            >
              <GripVertical className="h-5 w-5 cursor-grab text-muted-foreground" />

              <div className="flex-1">
                <h3 className="font-serif text-base font-semibold text-espresso">{cat.name}</h3>
                <p className="text-xs text-muted-foreground">Order: {cat.sort_order}</p>
              </div>

              <button
                onClick={() => toggleVisible(cat)}
                className={cn(
                  'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                  cat.is_visible
                    ? 'bg-green-100 text-green-700 hover:bg-green-200'
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                )}
              >
                {cat.is_visible ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                {cat.is_visible ? 'Visible' : 'Hidden'}
              </button>

              <button
                onClick={() => { setEditing(cat); setShowForm(true); }}
                className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-espresso"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                onClick={() => handleDelete(cat.id)}
                className="rounded p-1.5 text-muted-foreground hover:bg-red-50 hover:text-red-600"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          ))
        )}
      </div>

      {showForm && (
        <CategoryForm
          category={editing}
          onClose={() => setShowForm(false)}
          onSaved={() => { setShowForm(false); loadData(); }}
        />
      )}
    </div>
  );
}

function CategoryForm({
  category,
  onClose,
  onSaved,
}: {
  category: Category | null;
  onClose: () => void;
  onSaved: () => void;
}) {
  const [name, setName] = useState(category?.name ?? '');
  const [sortOrder, setSortOrder] = useState(category?.sort_order ?? 0);
  const [isVisible, setIsVisible] = useState(category?.is_visible ?? true);
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const supabase = createClient();
    const payload = { name, sort_order: Number(sortOrder), is_visible: isVisible };

    if (category) {
      const { error } = await supabase.from('categories').update(payload).eq('id', category.id);
      if (error) { toast.error('Failed to update category'); setSaving(false); return; }
      toast.success('Category updated');
    } else {
      const { error } = await supabase.from('categories').insert(payload);
      if (error) { toast.error('Failed to create category'); setSaving(false); return; }
      toast.success('Category created');
    }
    setSaving(false);
    onSaved();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div className="absolute inset-0 bg-espresso/80 backdrop-blur-sm" />
      <div
        className="relative z-10 w-full max-w-md animate-scale-in rounded-2xl bg-card p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold text-espresso">
            {category ? 'Edit Category' : 'Add New Category'}
          </h2>
          <button onClick={onClose} className="rounded-full p-2 text-muted-foreground hover:bg-muted">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Category Name *</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
              placeholder="e.g. Breakfast"
            />
          </div>
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Sort Order</label>
            <input
              type="number"
              min="0"
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => setIsVisible(!isVisible)}
            className={cn(
              'flex w-full items-center justify-between rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors',
              isVisible ? 'border-gold bg-gold/10 text-espresso' : 'border-border bg-background text-muted-foreground'
            )}
          >
            <span>{isVisible ? 'Visible on menu' : 'Hidden from menu'}</span>
            <span className={cn('h-4 w-4 rounded-full', isVisible ? 'bg-gold' : 'bg-muted')} />
          </button>

          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-gold-gradient py-3 text-sm font-semibold text-espresso shadow-sm transition-all hover:brightness-110 active:scale-95 disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {category ? 'Update' : 'Create'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-border px-6 py-3 text-sm font-medium text-muted-foreground hover:text-espresso"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
