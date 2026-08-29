'use client';

import { useState, useMemo, useRef, useEffect } from 'react';
import Image from 'next/image';
import { useLanguage } from '@/lib/language-context';
import { Search, X, Star, Sparkles, XCircle } from 'lucide-react';
import type { Category, MenuItem } from '@/lib/types';
import { cn } from '@/lib/utils';

type MenuBrowserProps = {
  categories: Category[];
  items: MenuItem[];
};

export function MenuBrowser({ categories, items }: MenuBrowserProps) {
  const { t, language } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);
  const sectionRefs = useRef<Record<string, HTMLDivElement | null>>({});
  const categoryBarRef = useRef<HTMLDivElement>(null);

  // Filter items
  const filteredItems = useMemo(() => {
    let result = items;
    if (activeCategory !== 'all') {
      result = result.filter((item) => item.category_id === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (item) =>
          item.english_name.toLowerCase().includes(q) ||
          (item.swahili_name?.toLowerCase().includes(q) ?? false) ||
          (item.english_description?.toLowerCase().includes(q) ?? false) ||
          (item.swahili_description?.toLowerCase().includes(q) ?? false)
      );
    }
    return result;
  }, [items, activeCategory, searchQuery]);

  // Group items by category for display
  const itemsByCategory = useMemo(() => {
    if (searchQuery.trim() || activeCategory !== 'all') {
      return [{ category: null, items: filteredItems }];
    }
    return categories.map((cat) => ({
      category: cat,
      items: filteredItems.filter((item) => item.category_id === cat.id),
    }));
  }, [categories, filteredItems, activeCategory, searchQuery]);

  // Scroll spy - update active category while scrolling
  useEffect(() => {
    if (searchQuery.trim() || activeCategory !== 'all') return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const catId = entry.target.getAttribute('data-category-id');
            if (catId) {
              setActiveCategory(catId);
              // Scroll the category bar to keep active item visible
              const activeBtn = categoryBarRef.current?.querySelector(`[data-cat="${catId}"]`);
              activeBtn?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
            }
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px' }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [itemsByCategory, searchQuery, activeCategory]);

  const scrollToCategory = (catId: string) => {
    if (catId === 'all') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = sectionRefs.current[catId];
    if (el) {
      const offset = 120;
      const top = el.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleCategoryClick = (catId: string) => {
    setActiveCategory(catId);
    if (catId !== 'all') {
      scrollToCategory(catId);
    }
  };

  return (
    <div>
      {/* Search bar */}
      <div className="sticky top-16 z-30 bg-background/95 backdrop-blur md:top-20">
        <div className="container-lux section-pad py-3">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.menu.searchPlaceholder}
              className="w-full rounded-full border border-border bg-card py-2.5 pl-11 pr-10 text-sm text-foreground placeholder:text-muted-foreground focus:border-gold focus:outline-none"
              aria-label={t.menu.search}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Category bar */}
      {!searchQuery && (
        <div className="sticky top-[6.5rem] z-20 bg-background/95 backdrop-blur md:top-[7.5rem]">
          <div
            ref={categoryBarRef}
            className="no-scrollbar flex gap-2 overflow-x-auto border-b border-border/50 px-4 py-3 sm:px-6 md:justify-center"
          >
            <CategoryButton
              active={activeCategory === 'all'}
              onClick={() => handleCategoryClick('all')}
              label={t.menu.all}
            />
            {categories.map((cat) => (
              <CategoryButton
                key={cat.id}
                active={activeCategory === cat.id}
                onClick={() => handleCategoryClick(cat.id)}
                label={cat.name}
                dataCat={cat.id}
              />
            ))}
          </div>
        </div>
      )}

      {/* Menu items */}
      <div className="container-lux section-pad py-8">
        {filteredItems.length === 0 ? (
          <EmptyState
            isSearch={!!searchQuery.trim()}
            title={searchQuery.trim() ? t.menu.noResults : t.menu.noItems}
            description={searchQuery.trim() ? t.menu.noResultsDesc : t.menu.noItemsDesc}
          />
        ) : (
          <div className="space-y-12">
            {itemsByCategory.map(({ category, items: catItems }, idx) => {
              if (catItems.length === 0) return null;
              return (
                <div
                  key={category?.id ?? 'filtered'}
                  ref={(el) => {
                    if (category) sectionRefs.current[category.id] = el;
                  }}
                  data-category-id={category?.id}
                >
                  {category && !searchQuery.trim() && activeCategory === 'all' && (
                    <div className="mb-6">
                      <h2 className="font-serif text-2xl font-semibold text-espresso md:text-3xl">
                        {category.name}
                      </h2>
                      <div className="mt-2 h-0.5 w-12 origin-left animate-gold-line bg-gold" />
                    </div>
                  )}
                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                    {catItems.map((item, i) => (
                      <MenuCard
                        key={item.id}
                        item={item}
                        language={language}
                        onClick={() => setSelectedItem(item)}
                        index={i}
                      />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Detail modal */}
      {selectedItem && (
        <ItemDetailModal
          item={selectedItem}
          language={language}
          onClose={() => setSelectedItem(null)}
        />
      )}
    </div>
  );
}

function CategoryButton({
  active,
  onClick,
  label,
  dataCat,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  dataCat?: string;
}) {
  return (
    <button
      data-cat={dataCat}
      onClick={onClick}
      className={cn(
        'whitespace-nowrap rounded-full px-4 py-2 text-sm font-medium transition-all',
        active
          ? 'bg-gold-gradient text-espresso shadow-sm'
          : 'border border-border text-muted-foreground hover:border-gold hover:text-espresso'
      )}
    >
      {label}
    </button>
  );
}

function MenuCard({
  item,
  language,
  onClick,
  index,
}: {
  item: MenuItem;
  language: 'en' | 'sw';
  onClick: () => void;
  index: number;
}) {
  const { t } = useLanguage();
  const name = language === 'sw' && item.swahili_name ? item.swahili_name : item.english_name;
  const description =
    language === 'sw' && item.swahili_description
      ? item.swahili_description
      : item.english_description ?? '';

  return (
    <button
      onClick={onClick}
      className="group animate-fade-in-up overflow-hidden rounded-2xl border border-border/60 bg-card text-left opacity-0 shadow-sm transition-all hover:shadow-lg hover:border-gold/40"
      style={{ animationDelay: `${Math.min(index * 50, 400)}ms` }}
    >
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        {item.image_url ? (
          <Image
            src={item.image_url}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-110"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-gradient-to-br from-beige to-cream">
            <span className="font-serif text-xl text-gold/40">Amorino</span>
          </div>
        )}
        {/* Badges */}
        <div className="absolute left-3 top-3 flex gap-1.5">
          {item.is_popular && (
            <span className="rounded-full bg-gold-gradient px-2.5 py-1 text-xs font-semibold text-espresso shadow-sm">
              {t.menu.popular}
            </span>
          )}
          {item.is_new && (
            <span className="rounded-full bg-espresso px-2.5 py-1 text-xs font-semibold text-cream shadow-sm">
              {t.menu.new}
            </span>
          )}
        </div>
        {!item.is_available && (
          <div className="absolute inset-0 flex items-center justify-center bg-espresso/60">
            <span className="rounded-full bg-cream/90 px-3 py-1.5 text-xs font-semibold text-espresso">
              {t.menu.unavailable}
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="font-serif text-base font-semibold text-espresso">{name}</h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">{description}</p>
        <p className="mt-3 font-serif text-lg font-semibold text-gold-dark">
          {t.menu.ksh} {item.price.toLocaleString()}
        </p>
      </div>
    </button>
  );
}

function ItemDetailModal({
  item,
  language,
  onClose,
}: {
  item: MenuItem;
  language: 'en' | 'sw';
  onClose: () => void;
}) {
  const { t } = useLanguage();
  const name = language === 'sw' && item.swahili_name ? item.swahili_name : item.english_name;
  const description =
    language === 'sw' && item.swahili_description
      ? item.swahili_description
      : item.english_description ?? '';

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onEsc);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onEsc);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-espresso/80 backdrop-blur-sm" />
      <div
        className="relative z-10 w-full max-w-lg animate-scale-in overflow-hidden rounded-2xl bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute right-3 top-3 z-20 rounded-full bg-espresso/60 p-2 text-cream backdrop-blur transition-colors hover:bg-espresso"
          aria-label="Close"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Image */}
        <div className="relative aspect-[16/10] overflow-hidden">
          {item.image_url ? (
            <Image
              src={item.image_url}
              alt={name}
              fill
              sizes="(max-width: 640px) 100vw, 500px"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-gradient-to-br from-beige to-cream">
              <span className="font-serif text-3xl text-gold/40">Amorino</span>
            </div>
          )}
          {/* Badges */}
          <div className="absolute left-4 top-4 flex gap-2">
            {item.is_popular && (
              <span className="flex items-center gap-1 rounded-full bg-gold-gradient px-3 py-1.5 text-xs font-semibold text-espresso shadow-md">
                <Star className="h-3 w-3 fill-espresso" />
                {t.menu.popular}
              </span>
            )}
            {item.is_new && (
              <span className="flex items-center gap-1 rounded-full bg-espresso px-3 py-1.5 text-xs font-semibold text-cream shadow-md">
                <Sparkles className="h-3 w-3 text-gold" />
                {t.menu.new}
              </span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          <h2 className="font-serif text-2xl font-semibold text-espresso">{name}</h2>
          <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{description}</p>

          <div className="mt-5 flex items-center justify-between border-t border-border/50 pt-5">
            <div>
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{t.detail.price}</p>
              <p className="font-serif text-2xl font-bold text-gold-dark">
                {t.menu.ksh} {item.price.toLocaleString()}
              </p>
            </div>
            <div className="text-right">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">{t.detail.category}</p>
              <p className="text-sm font-medium text-espresso">
                {item.is_available ? t.detail.available : t.detail.notAvailable}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function EmptyState({
  isSearch,
  title,
  description,
}: {
  isSearch: boolean;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center">
      <div className="mb-4 rounded-full bg-muted p-6">
        {isSearch ? (
          <XCircle className="h-10 w-10 text-muted-foreground" />
        ) : (
          <Search className="h-10 w-10 text-muted-foreground" />
        )}
      </div>
      <h3 className="font-serif text-xl font-semibold text-espresso">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-muted-foreground">{description}</p>
    </div>
  );
}
