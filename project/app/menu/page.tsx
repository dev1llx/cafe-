import type { Metadata } from 'next';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { MenuBrowser } from '@/components/menu-browser';
import { getCategories, getMenuItems, getRestaurantSettings } from '@/lib/data';

export const metadata: Metadata = {
  title: 'Menu — Amorino Cafe & Restaurant',
  description: 'Browse our full menu of breakfast, coffee, fresh juices, main courses, and more. Prices in KSh.',
};

export default async function MenuPage() {
  const [categories, items, settings] = await Promise.all([
    getCategories(),
    getMenuItems(),
    getRestaurantSettings(),
  ]);

  return (
    <>
      <SiteHeader />
      <main className="pt-16 md:pt-20">
        {/* Page header */}
        <div className="bg-espresso py-12 text-center md:py-16">
          <div className="container-lux section-pad">
            <div className="mb-3 flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-gold" />
              <span className="font-serif text-sm italic text-gold-light">{settings?.tagline ?? 'Eat. Drink. Love.'}</span>
              <span className="h-px w-12 bg-gold" />
            </div>
            <h1 className="font-serif text-3xl font-semibold text-cream md:text-4xl">Our Menu</h1>
            <p className="mx-auto mt-3 max-w-lg text-sm text-cream/60">
              {settings?.description ?? 'Explore our carefully crafted selection of dishes and drinks'}
            </p>
          </div>
        </div>

        <MenuBrowser categories={categories} items={items} />
      </main>
      <SiteFooter settings={settings} />
    </>
  );
}
