'use client';

import Link from 'next/link';
import { useLanguage } from '@/lib/language-context';
import { Logo } from '@/components/logo';
import { LanguageSwitcher } from '@/components/language-switcher';
import { Phone, MessageCircle, MapPin, Instagram, Facebook, Clock } from 'lucide-react';
import type { RestaurantSettings } from '@/lib/types';

export function SiteFooter({ settings }: { settings: RestaurantSettings | null }) {
  const { t } = useLanguage();

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <footer className="bg-espresso text-cream" id="contact">
      <div className="container-lux section-pad py-12 md:py-16">
        <div className="grid gap-10 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Logo width={56} height={56} />
            <h3 className="mt-4 font-serif text-lg font-semibold">
              {settings?.restaurant_name ?? 'Amorino Cafe & Restaurant'}
            </h3>
            <p className="mt-1 text-sm text-gold-light">{settings?.tagline ?? 'Eat. Drink. Love.'}</p>
          </div>

          {/* Opening hours */}
          <div>
            <h4 className="mb-4 flex items-center gap-2 font-serif text-sm font-semibold uppercase tracking-wider text-gold">
              <Clock className="h-4 w-4" /> {t.contact.openingHours}
            </h4>
            <ul className="space-y-1.5 text-sm text-cream/70">
              {days.map((day, i) => (
                <li key={day} className="flex justify-between">
                  <span>{dayLabels[i]}</span>
                  <span className="text-cream/90">{settings?.opening_hours?.[day] ?? 'Closed'}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="mb-4 font-serif text-sm font-semibold uppercase tracking-wider text-gold">
              {t.contact.title}
            </h4>
            <ul className="space-y-3 text-sm text-cream/70">
              {settings?.address && (
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                  <span>{settings.address}</span>
                </li>
              )}
              {settings?.phone && (
                <li>
                  <Link href={`tel:${settings.phone}`} className="flex items-center gap-2 hover:text-gold">
                    <Phone className="h-4 w-4 shrink-0 text-gold" />
                    <span>{settings.phone}</span>
                  </Link>
                </li>
              )}
              {settings?.whatsapp && (
                <li>
                  <Link href={`https://wa.me/${settings.whatsapp.replace(/[^0-9]/g, '')}`} className="flex items-center gap-2 hover:text-gold">
                    <MessageCircle className="h-4 w-4 shrink-0 text-gold" />
                    <span>WhatsApp</span>
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="mb-4 font-serif text-sm font-semibold uppercase tracking-wider text-gold">
              {t.contact.followUs}
            </h4>
            <div className="flex gap-3">
              {settings?.instagram_url && (
                <Link
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-cream/20 p-2.5 transition-colors hover:border-gold hover:text-gold"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </Link>
              )}
              {settings?.facebook_url && (
                <Link
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-cream/20 p-2.5 transition-colors hover:border-gold hover:text-gold"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </Link>
              )}
            </div>
            <div className="mt-6">
              <LanguageSwitcher className="border-cream/20" />
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-cream/10 pt-6 text-center text-xs text-cream/50">
          <p>
            {settings?.restaurant_name ?? 'Amorino Cafe & Restaurant'} — {settings?.tagline ?? 'Eat. Drink. Love.'} — Mombasa, Kenya
          </p>
          <p className="mt-1">
            &copy; {new Date().getFullYear()} {settings?.restaurant_name ?? 'Amorino Cafe & Restaurant'}. {t.footer.rights}
          </p>
        </div>
      </div>
    </footer>
  );
}
