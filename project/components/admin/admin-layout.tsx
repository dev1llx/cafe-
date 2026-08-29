'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/client';
import type { User } from '@supabase/supabase-js';
import { Logo } from '@/components/logo';
import { LayoutDashboard, UtensilsCrossed, FolderTree, Settings, LogOut, Menu, X } from 'lucide-react';
import { cn } from '@/lib/utils';

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) {
        router.replace('/admin/login');
        return;
      }
      setUser(session.user);
      setLoading(false);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session) {
        router.replace('/admin/login');
      } else {
        setUser(session.user);
      }
    });

    return () => authListener.subscription.unsubscribe();
  }, [router]);

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.replace('/admin/login');
    router.refresh();
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-espresso">
        <Logo width={48} height={48} />
      </div>
    );
  }

  const navItems = [
    { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/items', label: 'Menu Items', icon: UtensilsCrossed },
    { href: '/admin/categories', label: 'Categories', icon: FolderTree },
    { href: '/admin/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Sidebar */}
      <aside
        className={cn(
          'fixed left-0 top-0 z-40 h-full w-64 bg-espresso transition-transform duration-300',
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        )}
      >
        <div className="flex h-16 items-center justify-between px-4">
          <Link href="/admin" className="flex items-center gap-2">
            <Logo width={32} height={32} />
            <span className="font-serif text-sm font-semibold text-cream">AMORINO</span>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="text-cream md:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-4 space-y-1 px-3">
          {navItems.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors',
                  active
                    ? 'bg-gold-gradient text-espresso'
                    : 'text-cream/70 hover:bg-cream/10 hover:text-cream'
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4">
          <div className="mb-3 truncate text-xs text-cream/40">{user?.email}</div>
          <button
            onClick={handleSignOut}
            className="flex w-full items-center gap-2 rounded-lg border border-cream/20 px-3 py-2.5 text-sm text-cream/70 transition-colors hover:border-red-500/50 hover:text-red-400"
          >
            <LogOut className="h-4 w-4" />
            Sign Out
          </button>
          <Link
            href="/"
            className="mt-2 block text-center text-xs text-cream/40 hover:text-gold"
          >
            View Website
          </Link>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-espresso/50 backdrop-blur-sm md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="md:ml-64">
        {/* Mobile header */}
        <div className="flex h-16 items-center justify-between border-b border-border bg-card px-4 md:hidden">
          <button onClick={() => setSidebarOpen(true)} className="text-espresso">
            <Menu className="h-6 w-6" />
          </button>
          <span className="font-serif text-sm font-semibold text-espresso">Admin Panel</span>
          <div className="w-6" />
        </div>

        <main className="p-4 md:p-8">{children}</main>
      </div>
    </div>
  );
}
