'use client';

import { useLanguage } from '@/lib/language-context';
import { Phone, MessageCircle, MapPin, Clock, Instagram, Facebook } from 'lucide-react';
import type { RestaurantSettings } from '@/lib/types';

export function ContactSection({ settings }: { settings: RestaurantSettings | null }) {
  const { t } = useLanguage();

  const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
  const dayLabels = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

  const phone = settings?.phone ?? '';
  const whatsapp = settings?.whatsapp ?? '';
  const whatsappLink = `https://wa.me/${whatsapp.replace(/[^0-9]/g, '')}`;

  return (
    <section className="bg-beige py-16 md:py-24">
      <div className="container-lux section-pad">
        {/* Header */}
        <div className="mb-12 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-gold" />
            <MapPin className="h-4 w-4 text-gold" />
            <span className="h-px w-12 bg-gold" />
          </div>
          <h2 className="font-serif text-3xl font-semibold text-espresso md:text-4xl">
            {t.contact.title}
          </h2>
          <p className="mt-2 text-sm text-espresso/60">{t.contact.subtitle}</p>
        </div>

        <div className="grid gap-8 md:grid-cols-3">
          {/* Opening hours */}
          <div className="rounded-2xl border border-gold/20 bg-white/60 p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Clock className="h-5 w-5 text-gold" />
              <h3 className="font-serif text-lg font-semibold text-espresso">{t.contact.openingHours}</h3>
            </div>
            <ul className="space-y-2 text-sm text-espresso/70">
              {days.map((day, i) => (
                <li key={day} className="flex justify-between border-b border-gold/10 pb-2 last:border-0">
                  <span className="font-medium">{dayLabels[i]}</span>
                  <span className="text-espresso/80">{settings?.opening_hours?.[day] ?? 'Closed'}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Location */}
          <div className="rounded-2xl border border-gold/20 bg-white/60 p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-gold" />
              <h3 className="font-serif text-lg font-semibold text-espresso">{t.contact.location}</h3>
            </div>
            <p className="text-sm text-espresso/70">{settings?.address ?? 'Mombasa, Kenya'}</p>
            {settings?.google_maps_url && (
              <a
                href={settings.google_maps_url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/30 px-4 py-2 text-xs font-semibold text-espresso transition-colors hover:bg-gold hover:text-white"
              >
                <MapPin className="h-3.5 w-3.5" />
                {t.contact.getDirections}
              </a>
            )}
          </div>

          {/* Contact */}
          <div className="rounded-2xl border border-gold/20 bg-white/60 p-6 shadow-sm">
            <div className="mb-4 flex items-center gap-2">
              <Phone className="h-5 w-5 text-gold" />
              <h3 className="font-serif text-lg font-semibold text-espresso">{t.contact.phone}</h3>
            </div>
            <ul className="space-y-3 text-sm text-espresso/70">
              {phone && (
                <li>
                  <a href={`tel:${phone}`} className="flex items-center gap-2 hover:text-gold">
                    <Phone className="h-4 w-4 text-gold" />
                    {phone}
                  </a>
                </li>
              )}
              {whatsapp && (
                <li>
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-gold">
                    <MessageCircle className="h-4 w-4 text-gold" />
                    {whatsapp}
                  </a>
                </li>
              )}
            </ul>
            {/* Social */}
            <div className="mt-4 flex gap-2">
              {settings?.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-gold/30 p-2 transition-colors hover:bg-gold hover:text-white"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4" />
                </a>
              )}
              {settings?.facebook_url && (
                <a
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-gold/30 p-2 transition-colors hover:bg-gold hover:text-white"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          {settings?.enable_call_button && phone && (
            <a
              href={`tel:${phone}`}
              className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-semibold text-cream shadow-lg transition-all hover:bg-espresso-light active:scale-95"
            >
              <Phone className="h-4 w-4 text-gold" />
              {t.contact.callUs}
            </a>
          )}
          {settings?.enable_whatsapp_button && whatsapp && (
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-gold-gradient px-6 py-3 text-sm font-semibold text-espresso shadow-lg transition-all hover:brightness-110 active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp
            </a>
          )}
          {settings?.enable_directions_button && settings?.google_maps_url && (
            <a
              href={settings.google_maps_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-espresso/30 px-6 py-3 text-sm font-semibold text-espresso transition-all hover:bg-espresso hover:text-cream active:scale-95"
            >
              <MapPin className="h-4 w-4" />
              {t.contact.getDirections}
            </a>
          )}
        </div>
      </div>
    </section>
  );
}
