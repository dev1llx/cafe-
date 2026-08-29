'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from '@/lib/language-context';
import { Logo } from '@/components/logo';
import { ArrowRight, Phone } from 'lucide-react';

const HERO_IMAGE = 'https://images.pexels.com/photos/10135116/pexels-photo-10135116.jpeg?auto=compress&cs=tinysrgb&w=1920';

export function Hero() {
  const { t } = useLanguage();

  return (
    <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden">
      {/* Background image with slow zoom */}
      <div className="absolute inset-0 z-0">
        <Image
          src={HERO_IMAGE}
          alt="Amorino Cafe & Restaurant interior"
          fill
          priority
          sizes="100vw"
          className="object-cover animate-slow-zoom"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/80 via-espresso/60 to-espresso/90" />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center px-4 text-center">
        {/* Logo reveal */}
        <div className="animate-fade-in-down opacity-0" style={{ animationDelay: '0.1s' }}>
          <div className="rounded-full bg-cream/10 p-2 backdrop-blur-sm">
            <Logo width={80} height={80} priority />
          </div>
        </div>

        {/* Restaurant name */}
        <h1
          className="mt-6 animate-fade-in-up font-serif text-3xl font-semibold tracking-wide text-cream opacity-0 sm:text-4xl md:text-5xl lg:text-6xl"
          style={{ animationDelay: '0.3s' }}
        >
          AMORINO
          <span className="block text-gold-gradient text-xl sm:text-2xl md:text-3xl">
            CAFE & RESTAURANT
          </span>
        </h1>

        {/* Tagline with gold lines */}
        <div
          className="mt-4 flex animate-fade-in items-center gap-3 opacity-0"
          style={{ animationDelay: '0.5s' }}
        >
          <span className="h-px w-8 origin-left animate-gold-line bg-gold md:w-16" />
          <p className="font-serif text-base italic text-gold-light sm:text-lg md:text-xl">
            {t.hero.tagline}
          </p>
          <span className="h-px w-8 origin-left animate-gold-line bg-gold md:w-16" />
        </div>

        {/* Intro */}
        <p
          className="mt-6 max-w-xl animate-fade-in-up text-sm leading-relaxed text-cream/70 opacity-0 sm:text-base md:text-lg"
          style={{ animationDelay: '0.7s' }}
        >
          {t.hero.intro}
        </p>

        {/* CTAs */}
        <div
          className="mt-8 flex animate-fade-in-up flex-col gap-3 opacity-0 sm:flex-row"
          style={{ animationDelay: '0.9s' }}
        >
          <Link
            href="/menu"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-gold-gradient px-8 py-3.5 text-sm font-semibold text-espresso shadow-lg transition-all hover:shadow-xl hover:brightness-110 active:scale-95"
          >
            {t.hero.exploreMenu}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/#contact"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-cream/30 px-8 py-3.5 text-sm font-semibold text-cream transition-all hover:border-gold hover:text-gold active:scale-95"
          >
            <Phone className="h-4 w-4" />
            {t.hero.contactUs}
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in opacity-0" style={{ animationDelay: '1.2s' }}>
        <div className="flex h-10 w-6 justify-center rounded-full border border-cream/30">
          <div className="mt-2 h-2 w-1 animate-bounce rounded-full bg-gold" />
        </div>
      </div>
    </section>
  );
}
