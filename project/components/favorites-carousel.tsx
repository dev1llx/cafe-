'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { useLanguage } from '@/lib/language-context';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import type { MenuItem } from '@/lib/types';

export function FavoritesCarousel({ items }: { items: MenuItem[] }) {
  const { t, language } = useLanguage();
  const scrollRef = useRef<HTMLDivElement>(null);

  if (!items.length) return null;

  const scroll = (dir: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const amount = scrollRef.current.clientWidth * 0.8;
    scrollRef.current.scrollBy({
      left: dir === 'left' ? -amount : amount,
      behavior: 'smooth',
    });
  };

  return (
    <section className="bg-espresso py-16 md:py-24">
      <div className="container-lux section-pad">
        {/* Header */}
        <div className="mb-10 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gold" />
            <Star className="h-4 w-4 text-gold" />
            <span className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-serif text-3xl font-semibold text-cream md:text-4xl">
            {t.favorites.title}
          </h2>
          <p className="mt-2 text-sm text-gold-light italic">{t.favorites.subtitle}</p>
        </div>

        {/* Carousel controls */}
        <div className="relative">
          <div
            ref={scrollRef}
            className="no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4"
          >
            {items.map((item) => (
              <div
                key={item.id}
                className="group relative w-[280px] shrink-0 snap-center sm:w-[320px]"
              >
                <div className="overflow-hidden rounded-2xl border border-cream/10 bg-card">
                  {/* Image */}
                  <div className="relative h-48 overflow-hidden sm:h-56">
                    {item.image_url ? (
                      <Image
                        src={item.image_url}
                        alt={item.english_name}
                        fill
                        sizes="320px"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center bg-gradient-to-br from-espresso-light to-espresso">
                        <span className="font-serif text-2xl text-gold/40">Amorino</span>
                      </div>
                    )}
                    {item.is_popular && (
                      <span className="absolute left-3 top-3 rounded-full bg-gold-gradient px-2.5 py-1 text-xs font-semibold text-espresso">
                        {t.menu.popular}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <h3 className="font-serif text-lg font-semibold text-cream">
                      {language === 'sw' && item.swahili_name ? item.swahili_name : item.english_name}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs text-cream/60">
                      {language === 'sw' && item.swahili_description
                        ? item.swahili_description
                        : item.english_description ?? ''}
                    </p>
                    <p className="mt-3 font-serif text-xl font-semibold text-gold">
                      {t.menu.ksh} {item.price.toLocaleString()}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Arrow buttons */}
          <button
            onClick={() => scroll('left')}
            className="absolute -left-2 top-1/2 hidden -translate-y-1/2 rounded-full border border-cream/20 bg-espresso/80 p-2.5 text-cream backdrop-blur transition-colors hover:border-gold hover:text-gold md:block"
            aria-label="Scroll left"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="absolute -right-2 top-1/2 hidden -translate-y-1/2 rounded-full border border-cream/20 bg-espresso/80 p-2.5 text-cream backdrop-blur transition-colors hover:border-gold hover:text-gold md:block"
            aria-label="Scroll right"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
