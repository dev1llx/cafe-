'use client';

import Image from 'next/image';
import { useLanguage } from '@/lib/language-context';
import { UtensilsCrossed, Heart, Sparkles } from 'lucide-react';
import type { RestaurantSettings } from '@/lib/types';

const STORY_IMAGE_1 = 'https://images.pexels.com/photos/32568165/pexels-photo-32568165.jpeg?auto=compress&cs=tinysrgb&w=800';
const STORY_IMAGE_2 = 'https://images.pexels.com/photos/12872904/pexels-photo-12872904.jpeg?auto=compress&cs=tinysrgb&w=800';

export function StorySection({ settings }: { settings: RestaurantSettings | null }) {
  const { t, language } = useLanguage();
  const story = settings?.story ?? '';

  return (
    <section id="story" className="bg-cream py-16 md:py-24">
      <div className="container-lux section-pad">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gold" />
            <UtensilsCrossed className="h-4 w-4 text-gold" />
            <span className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-serif text-3xl font-semibold text-espresso md:text-4xl">
            {t.story.title}
          </h2>
        </div>

        {/* Story content */}
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* Image collage */}
          <div className="relative">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl shadow-xl">
              <Image
                src={STORY_IMAGE_1}
                alt="Amorino restaurant ambiance"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-4 h-32 w-32 overflow-hidden rounded-2xl border-4 border-cream shadow-lg sm:h-40 sm:w-40">
              <Image
                src={STORY_IMAGE_2}
                alt="Amorino coffee"
                fill
                sizes="160px"
                className="object-cover"
              />
            </div>
          </div>

          {/* Text */}
          <div className="space-y-6">
            <p className="text-sm leading-relaxed text-espresso/80 md:text-base">{story}</p>

            {/* Philosophy */}
            <div className="flex gap-4 rounded-xl border border-gold/20 bg-white/50 p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-gradient">
                <Sparkles className="h-5 w-5 text-espresso" />
              </div>
              <div>
                <h3 className="font-serif text-base font-semibold text-espresso">
                  {t.story.philosophyTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-espresso/70">
                  {language === 'en'
                    ? 'We blend the rich flavors of Kenyan coastal cuisine with international favorites, all prepared with fresh, locally-sourced ingredients.'
                    : 'Tunachanganya ladha za upwa wa Kenya na vyakula vya kimataifa, vyote vilivyotengenezwa kwa viungo freshi vya eneo.'}
                </p>
              </div>
            </div>

            {/* Hospitality */}
            <div className="flex gap-4 rounded-xl border border-gold/20 bg-white/50 p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-gradient">
                <Heart className="h-5 w-5 text-espresso" />
              </div>
              <div>
                <h3 className="font-serif text-base font-semibold text-espresso">
                  {t.story.hospitalityTitle}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-espresso/70">
                  {language === 'en'
                    ? 'Whether you join us for morning coffee, a family lunch, or an evening meal, we treat every guest like family.'
                    : 'Iwe unakuja kwa kahawa ya asubuhi, chakula cha familia, au chakula cha jioni, tunamhudumia kila mteja kama familia.'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
