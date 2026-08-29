'use client';

import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';
import type { AdminStats } from '@/lib/types';
import { UtensilsCrossed, Eye, EyeOff, Star, Sparkles, FolderTree, TrendingUp, Settings } from 'lucide-react';
import Link from 'next/link';

export function DashboardView() {
  const [stats, setStats] = useState<AdminStats | null>(null);
  const [recentItems, setRecentItems] = useState<{ id: string; english_name: string; updated_at: string }[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const [itemsRes, catsRes] = await Promise.all([
        supabase.from('menu_items').select('*'),
        supabase.from('categories').select('*'),
      ]);

      const allItems = itemsRes.data ?? [];
      const allCats = catsRes.data ?? [];

      setStats({
        totalItems: allItems.length,
        publishedItems: allItems.filter((i) => i.is_published).length,
        unpublishedItems: allItems.filter((i) => !i.is_published).length,
        hiddenItems: allItems.filter((i) => !i.is_available).length,
        popularItems: allItems.filter((i) => i.is_popular).length,
        featuredItems: allItems.filter((i) => i.is_featured).length,
        totalCategories: allCats.length,
      });

      const recent = [...allItems]
        .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
        .slice(0, 5)
        .map((i) => ({ id: i.id, english_name: i.english_name, updated_at: i.updated_at }));
      setRecentItems(recent);
      setLoading(false);
    }
    load();
  }, []);

  if (loading || !stats) {
    return <div className="flex h-64 items-center justify-center text-muted-foreground">Loading...</div>;
  }

  const statCards = [
    { label: 'Total Items', value: stats.totalItems, icon: UtensilsCrossed, color: 'text-espresso' },
    { label: 'Published', value: stats.publishedItems, icon: Eye, color: 'text-green-600' },
    { label: 'Unpublished', value: stats.unpublishedItems, icon: EyeOff, color: 'text-orange-500' },
    { label: 'Hidden', value: stats.hiddenItems, icon: EyeOff, color: 'text-red-500' },
    { label: 'Popular', value: stats.popularItems, icon: Star, color: 'text-gold' },
    { label: 'Featured', value: stats.featuredItems, icon: Sparkles, color: 'text-gold-dark' },
    { label: 'Categories', value: stats.totalCategories, icon: FolderTree, color: 'text-espresso' },
  ];

  return (
    <div>
      <h1 className="mb-2 font-serif text-2xl font-semibold text-espresso">Dashboard</h1>
      <p className="mb-8 text-sm text-muted-foreground">Overview of your restaurant menu</p>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {statCards.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-border bg-card p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <stat.icon className={`h-5 w-5 ${stat.color}`} />
            </div>
            <p className="mt-3 font-serif text-3xl font-bold text-espresso">{stat.value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="mt-8">
        <h2 className="mb-4 font-serif text-lg font-semibold text-espresso">Quick Actions</h2>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/admin/items"
            className="inline-flex items-center gap-2 rounded-lg bg-espresso px-4 py-2.5 text-sm font-medium text-cream transition-colors hover:bg-espresso-light"
          >
            <UtensilsCrossed className="h-4 w-4" />
            Manage Menu Items
          </Link>
          <Link
            href="/admin/categories"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-espresso transition-colors hover:border-gold"
          >
            <FolderTree className="h-4 w-4" />
            Manage Categories
          </Link>
          <Link
            href="/admin/settings"
            className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-2.5 text-sm font-medium text-espresso transition-colors hover:border-gold"
          >
            <Settings className="h-4 w-4" />
            Edit Settings
          </Link>
        </div>
      </div>

      {/* Recent changes */}
      <div className="mt-8">
        <h2 className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold text-espresso">
          <TrendingUp className="h-5 w-5" />
          Recent Changes
        </h2>
        <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
          {recentItems.length === 0 ? (
            <p className="p-6 text-sm text-muted-foreground">No items yet.</p>
          ) : (
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Item</th>
                  <th className="px-4 py-3 text-left text-xs font-medium uppercase tracking-wider text-muted-foreground">Last Updated</th>
                </tr>
              </thead>
              <tbody>
                {recentItems.map((item) => (
                  <tr key={item.id} className="border-b border-border/50 last:border-0">
                    <td className="px-4 py-3 text-sm font-medium text-espresso">{item.english_name}</td>
                    <td className="px-4 py-3 text-sm text-muted-foreground">
                      {new Date(item.updated_at).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
