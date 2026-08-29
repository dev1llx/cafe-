'use client';

import { createClient } from '@/lib/supabase/client';
import { useEffect, useState, useCallback } from 'react';
import type { Category, MenuItem } from '@/lib/types';
import { Plus, Pencil, Trash2, Copy, Eye, EyeOff, Star, Sparkles, Search, Loader2, X, Upload } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

export function MenuItemsManager() {
  const [items, setItems] = useState<MenuItem[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [editingItem, setEditingItem] = useState<MenuItem | null>(null);
  const [showForm, setShowForm] = useState(false);

  const loadData = useCallback(async () => {
    const supabase = createClient();
    const [itemsRes, catsRes] = await Promise.all([
      supabase.from('menu_items').select('*').order('sort_order'),
      supabase.from('categories').select('*').order('sort_order'),
    ]);
    setItems(itemsRes.data ?? []);
    setCategories(catsRes.data ?? []);
    setLoading(false);
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const filteredItems = items.filter((item) => {
    if (filterCategory !== 'all' && item.category_id !== filterCategory) return false;
    if (search && !item.english_name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this item?')) return;
    const supabase = createClient();
    const { error } = await supabase.from('menu_items').delete().eq('id', id);
    if (error) {
      toast.error('Failed to delete item');
      return;
    }
    toast.success('Item deleted');
    loadData();
  };

  const handleDuplicate = async (item: MenuItem) => {
    const supabase = createClient();
    const { id, created_at, updated_at, ...rest } = item;
    const { error } = await supabase.from('menu_items').insert({
      ...rest,
      english_name: `${item.english_name} (Copy)`,
      is_published: false,
    });
    if (error) {
      toast.error('Failed to duplicate item');
      return;
    }
    toast.success('Item duplicated');
    loadData();
  };

  const toggleField = async (item: MenuItem, field: keyof MenuItem, value: boolean) => {
    const supabase = createClient();
    const { error } = await supabase.from('menu_items').update({ [field]: value }).eq('id', item.id);
    if (error) {
      toast.error('Failed to update item');
      return;
    }
    toast.success('Updated');
    loadData();
  };

  if (loading) {
    return <div className="flex h-64 items-center justify-center text-muted-foreground">Loading...</div>;
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl font-semibold text-espresso">Menu Items</h1>
          <p className="text-sm text-muted-foreground">{items.length} items total</p>
        </div>
        <button
          onClick={() => { setEditingItem(null); setShowForm(true); }}
          className="inline-flex items-center gap-2 rounded-lg bg-gold-gradient px-4 py-2.5 text-sm font-semibold text-espresso shadow-sm transition-all hover:brightness-110 active:scale-95"
        >
          <Plus className="h-4 w-4" />
          Add New Item
        </button>
      </div>

      {/* Filters */}
      <div className="mb-6 flex flex-wrap gap-3">
        <div className="relative flex-1 min-w-[200px]">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search items..."
            className="w-full rounded-lg border border-border bg-card py-2 pl-10 pr-4 text-sm focus:border-gold focus:outline-none"
          />
        </div>
        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="rounded-lg border border-border bg-card px-4 py-2 text-sm focus:border-gold focus:outline-none"
        >
          <option value="all">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>{cat.name}</option>
          ))}
        </select>
      </div>

      {/* Items table */}
      <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Name</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Category</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Price</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Status</th>
                <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Badges</th>
                <th className="px-4 py-3 text-right text-xs font-medium uppercase tracking-wider text-muted-foreground">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-12 text-center text-sm text-muted-foreground">
                    No items found. Click "Add New Item" to create one.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => {
                  const cat = categories.find((c) => c.id === item.category_id);
                  return (
                    <tr key={item.id} className="border-b border-border/50 last:border-0 hover:bg-muted/30">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          {item.image_url ? (
                            <img src={item.image_url} alt={item.english_name} className="h-10 w-10 rounded-lg object-cover" />
                          ) : (
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-muted text-xs text-muted-foreground">N/A</div>
                          )}
                          <span className="text-sm font-medium text-espresso">{item.english_name}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{cat?.name ?? '—'}</td>
                      <td className="px-4 py-3 text-sm font-medium text-espresso">KSh {item.price.toLocaleString()}</td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col gap-1">
                          <button
                            onClick={() => toggleField(item, 'is_published', !item.is_published)}
                            className={cn(
                              'inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                              item.is_published
                                ? 'bg-green-100 text-green-700 hover:bg-green-200'
                                : 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                            )}
                          >
                            {item.is_published ? <Eye className="h-3 w-3" /> : <EyeOff className="h-3 w-3" />}
                            {item.is_published ? 'Published' : 'Unpublished'}
                          </button>
                          <button
                            onClick={() => toggleField(item, 'is_available', !item.is_available)}
                            className={cn(
                              'inline-flex w-fit items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium transition-colors',
                              item.is_available
                                ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                                : 'bg-red-100 text-red-700 hover:bg-red-200'
                            )}
                          >
                            {item.is_available ? 'Available' : 'Unavailable'}
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          <button
                            onClick={() => toggleField(item, 'is_popular', !item.is_popular)}
                            className={cn('rounded p-1 transition-colors', item.is_popular ? 'text-gold' : 'text-muted-foreground/40 hover:text-gold')}
                            title="Toggle Popular"
                          >
                            <Star className={cn('h-4 w-4', item.is_popular && 'fill-gold')} />
                          </button>
                          <button
                            onClick={() => toggleField(item, 'is_featured', !item.is_featured)}
                            className={cn('rounded p-1 transition-colors', item.is_featured ? 'text-gold-dark' : 'text-muted-foreground/40 hover:text-gold-dark')}
                            title="Toggle Featured"
                          >
                            <Sparkles className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => toggleField(item, 'is_new', !item.is_new)}
                            className={cn('rounded p-1 transition-colors', item.is_new ? 'text-espresso' : 'text-muted-foreground/40 hover:text-espresso')}
                            title="Toggle New"
                          >
                            <span className="text-xs font-bold">N</span>
                          </button>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex justify-end gap-1">
                          <button onClick={() => { setEditingItem(item); setShowForm(true); }} className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-espresso" title="Edit">
                            <Pencil className="h-4 w-4" />
                          </button>
                          <button onClick={() => handleDuplicate(item)} className="rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-espresso" title="Duplicate">
                            <Copy className="h-4 w-4" />
                          </button>
                          <button onClick={() => handleDelete(item.id)} className="rounded p-1.5 text-muted-foreground hover:bg-red-50 hover:text-red-600" title="Delete">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Form modal */}
      {showForm && (
        <MenuItemForm
          item={editingItem}
          categories={categories}
          onClose={() => setShowForm(false)}
          onSaved={() => { setShowForm(false); loadData(); }}
        />
      )}
    </div>
  );
}

function MenuItemForm({
  item,
  categories,
  onClose,
  onSaved,
}: {
  item: MenuItem | null;
  categories: Category[];
  onClose: () => void;
  onSaved: () => void;
}) {
  const [formData, setFormData] = useState({
    category_id: item?.category_id ?? categories[0]?.id ?? '',
    english_name: item?.english_name ?? '',
    swahili_name: item?.swahili_name ?? '',
    english_description: item?.english_description ?? '',
    swahili_description: item?.swahili_description ?? '',
    price: item?.price ?? 0,
    image_url: item?.image_url ?? '',
    is_published: item?.is_published ?? false,
    is_available: item?.is_available ?? true,
    is_popular: item?.is_popular ?? false,
    is_new: item?.is_new ?? false,
    is_featured: item?.is_featured ?? false,
    sort_order: item?.sort_order ?? 0,
  });
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  const handleUpload = async (file: File) => {
    setUploading(true);
    try {
      const supabase = createClient();
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}.${fileExt}`;
      const filePath = `menu-items/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('menu-images')
        .upload(filePath, file, { cacheControl: '3600', upsert: false });

      if (uploadError) throw uploadError;

      const { data: { publicUrl } } = supabase.storage
        .from('menu-images')
        .getPublicUrl(filePath);

      setFormData((prev) => ({ ...prev, image_url: publicUrl }));
      toast.success('Image uploaded');
    } catch {
      toast.error('Failed to upload image. Make sure the menu-images bucket exists.');
    }
    setUploading(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const supabase = createClient();
    const payload = {
      ...formData,
      price: Number(formData.price),
      sort_order: Number(formData.sort_order),
    };

    if (item) {
      const { error } = await supabase.from('menu_items').update(payload).eq('id', item.id);
      if (error) {
        toast.error('Failed to update item');
        setSaving(false);
        return;
      }
      toast.success('Item updated');
    } else {
      const { error } = await supabase.from('menu_items').insert(payload);
      if (error) {
        toast.error('Failed to create item');
        setSaving(false);
        return;
      }
      toast.success('Item created');
    }
    setSaving(false);
    onSaved();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in" onClick={onClose}>
      <div className="absolute inset-0 bg-espresso/80 backdrop-blur-sm" />
      <div
        className="relative z-10 max-h-[90vh] w-full max-w-2xl animate-scale-in overflow-y-auto rounded-2xl bg-card p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-serif text-xl font-semibold text-espresso">
            {item ? 'Edit Menu Item' : 'Add New Item'}
          </h2>
          <button onClick={onClose} className="rounded-full p-2 text-muted-foreground hover:bg-muted">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Image upload */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Food Image</label>
            <div className="flex items-center gap-4">
              {formData.image_url ? (
                <img src={formData.image_url} alt="Preview" className="h-20 w-20 rounded-lg object-cover" />
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-lg bg-muted text-xs text-muted-foreground">No image</div>
              )}
              <div className="flex flex-col gap-2">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-border bg-background px-4 py-2 text-sm font-medium text-espresso hover:border-gold">
                  {uploading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />}
                  {uploading ? 'Uploading...' : 'Upload Image'}
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) handleUpload(file);
                    }}
                  />
                </label>
                {formData.image_url && (
                  <button
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, image_url: '' }))}
                    className="text-xs text-red-500 hover:text-red-600"
                  >
                    Remove image
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* English name */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">English Name *</label>
            <input
              type="text"
              required
              value={formData.english_name}
              onChange={(e) => setFormData((prev) => ({ ...prev, english_name: e.target.value }))}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
            />
          </div>

          {/* Swahili name */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Kiswahili Name</label>
            <input
              type="text"
              value={formData.swahili_name}
              onChange={(e) => setFormData((prev) => ({ ...prev, swahili_name: e.target.value }))}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
            />
          </div>

          {/* English description */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">English Description</label>
            <textarea
              value={formData.english_description}
              onChange={(e) => setFormData((prev) => ({ ...prev, english_description: e.target.value }))}
              rows={2}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
            />
          </div>

          {/* Swahili description */}
          <div>
            <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Kiswahili Description</label>
            <textarea
              value={formData.swahili_description}
              onChange={(e) => setFormData((prev) => ({ ...prev, swahili_description: e.target.value }))}
              rows={2}
              className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
            />
          </div>

          {/* Price + Category + Sort */}
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Price (KSh) *</label>
              <input
                type="number"
                required
                min="0"
                step="50"
                value={formData.price}
                onChange={(e) => setFormData((prev) => ({ ...prev, price: Number(e.target.value) }))}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Category *</label>
              <select
                required
                value={formData.category_id}
                onChange={(e) => setFormData((prev) => ({ ...prev, category_id: e.target.value }))}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
              >
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1.5 block text-xs font-medium text-muted-foreground">Sort Order</label>
              <input
                type="number"
                min="0"
                value={formData.sort_order}
                onChange={(e) => setFormData((prev) => ({ ...prev, sort_order: Number(e.target.value) }))}
                className="w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none"
              />
            </div>
          </div>

          {/* Toggles */}
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
            <Toggle label="Published" checked={formData.is_published} onChange={(v) => setFormData((prev) => ({ ...prev, is_published: v }))} />
            <Toggle label="Available" checked={formData.is_available} onChange={(v) => setFormData((prev) => ({ ...prev, is_available: v }))} />
            <Toggle label="Popular" checked={formData.is_popular} onChange={(v) => setFormData((prev) => ({ ...prev, is_popular: v }))} />
            <Toggle label="New" checked={formData.is_new} onChange={(v) => setFormData((prev) => ({ ...prev, is_new: v }))} />
            <Toggle label="Featured" checked={formData.is_featured} onChange={(v) => setFormData((prev) => ({ ...prev, is_featured: v }))} />
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={saving}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-lg bg-gold-gradient py-3 text-sm font-semibold text-espresso shadow-sm transition-all hover:brightness-110 active:scale-95 disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
              {item ? 'Update Item' : 'Create Item'}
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

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={cn(
        'flex items-center justify-between rounded-lg border px-3 py-2.5 text-xs font-medium transition-colors',
        checked
          ? 'border-gold bg-gold/10 text-espresso'
          : 'border-border bg-background text-muted-foreground'
      )}
    >
      <span>{label}</span>
      <span className={cn('h-4 w-4 rounded-full', checked ? 'bg-gold' : 'bg-muted')} />
    </button>
  );
}
