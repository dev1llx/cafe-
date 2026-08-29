'use client';

import { createClient } from '@/lib/supabase/client';
import { useEffect, useState } from 'react';
import type { RestaurantSettings } from '@/lib/types';
import { Loader2, Save } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

const DAYS = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
const DAY_LABELS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];

export function SettingsManager() {
  const [settings, setSettings] = useState<RestaurantSettings | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function load() {
      const supabase = createClient();
      const { data } = await supabase
        .from('restaurant_settings')
        .select('*')
        .eq('id', '00000000-0000-0000-0000-000000000001')
        .maybeSingle();
      setSettings(data);
      setLoading(false);
    }
    load();
  }, []);

  const update = (field: keyof RestaurantSettings, value: string | boolean | Record<string, string>) => {
    setSettings((prev) => prev ? { ...prev, [field]: value } : prev);
  };

  const updateHours = (day: string, value: string) => {
    setSettings((prev) => {
      if (!prev) return prev;
      const hours = { ...(prev.opening_hours ?? {}), [day]: value };
      return { ...prev, opening_hours: hours };
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;
    setSaving(true);
    const supabase = createClient();
    const { error } = await supabase
      .from('restaurant_settings')
      .update({
        restaurant_name: settings.restaurant_name,
        tagline: settings.tagline,
        description: settings.description,
        phone: settings.phone,
        whatsapp: settings.whatsapp,
        address: settings.address,
        google_maps_url: settings.google_maps_url,
        opening_hours: settings.opening_hours,
        instagram_url: settings.instagram_url,
        facebook_url: settings.facebook_url,
        story: settings.story,
        enable_call_button: settings.enable_call_button,
        enable_whatsapp_button: settings.enable_whatsapp_button,
        enable_directions_button: settings.enable_directions_button,
      })
      .eq('id', '00000000-0000-0000-0000-000000000001');

    if (error) {
      toast.error('Failed to save settings');
    } else {
      toast.success('Settings saved successfully');
    }
    setSaving(false);
  };

  if (loading || !settings) {
    return <div className="flex h-64 items-center justify-center text-muted-foreground">Loading...</div>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      <div>
        <h1 className="font-serif text-2xl font-semibold text-espresso">Restaurant Settings</h1>
        <p className="text-sm text-muted-foreground">Manage your restaurant information</p>
      </div>

      {/* Restaurant Info */}
      <Section title="Restaurant Information">
        <Field label="Restaurant Name">
          <input type="text" value={settings.restaurant_name} onChange={(e) => update('restaurant_name', e.target.value)} className={inputClass} />
        </Field>
        <Field label="Tagline">
          <input type="text" value={settings.tagline} onChange={(e) => update('tagline', e.target.value)} className={inputClass} />
        </Field>
        <Field label="Description" full>
          <textarea rows={3} value={settings.description ?? ''} onChange={(e) => update('description', e.target.value)} className={inputClass} />
        </Field>
      </Section>

      {/* Contact Info */}
      <Section title="Contact Information">
        <Field label="Phone">
          <input type="text" value={settings.phone ?? ''} onChange={(e) => update('phone', e.target.value)} className={inputClass} placeholder="+254..." />
        </Field>
        <Field label="WhatsApp">
          <input type="text" value={settings.whatsapp ?? ''} onChange={(e) => update('whatsapp', e.target.value)} className={inputClass} placeholder="+254..." />
        </Field>
        <Field label="Address" full>
          <input type="text" value={settings.address ?? ''} onChange={(e) => update('address', e.target.value)} className={inputClass} />
        </Field>
        <Field label="Google Maps URL" full>
          <input type="text" value={settings.google_maps_url ?? ''} onChange={(e) => update('google_maps_url', e.target.value)} className={inputClass} />
        </Field>
      </Section>

      {/* Opening Hours */}
      <Section title="Opening Hours">
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {DAYS.map((day, i) => (
            <div key={day}>
              <label className="mb-1 block text-xs font-medium text-muted-foreground">{DAY_LABELS[i]}</label>
              <input
                type="text"
                value={settings.opening_hours?.[day] ?? ''}
                onChange={(e) => updateHours(day, e.target.value)}
                className={inputClass}
                placeholder="7:00 AM - 10:00 PM"
              />
            </div>
          ))}
        </div>
      </Section>

      {/* Social Media */}
      <Section title="Social Media">
        <Field label="Instagram URL">
          <input type="text" value={settings.instagram_url ?? ''} onChange={(e) => update('instagram_url', e.target.value)} className={inputClass} />
        </Field>
        <Field label="Facebook URL">
          <input type="text" value={settings.facebook_url ?? ''} onChange={(e) => update('facebook_url', e.target.value)} className={inputClass} />
        </Field>
      </Section>

      {/* Story */}
      <Section title="Our Story Section">
        <Field label="Story" full>
          <textarea rows={6} value={settings.story ?? ''} onChange={(e) => update('story', e.target.value)} className={inputClass} />
        </Field>
      </Section>

      {/* Action Buttons */}
      <Section title="Action Buttons">
        <div className="space-y-3">
          <ToggleRow label="Enable Call Button" checked={settings.enable_call_button} onChange={(v) => update('enable_call_button', v)} />
          <ToggleRow label="Enable WhatsApp Button" checked={settings.enable_whatsapp_button} onChange={(v) => update('enable_whatsapp_button', v)} />
          <ToggleRow label="Enable Directions Button" checked={settings.enable_directions_button} onChange={(v) => update('enable_directions_button', v)} />
        </div>
      </Section>

      {/* Save button */}
      <div className="sticky bottom-4 flex justify-end">
        <button
          type="submit"
          disabled={saving}
          className="inline-flex items-center gap-2 rounded-lg bg-gold-gradient px-8 py-3 text-sm font-semibold text-espresso shadow-lg transition-all hover:brightness-110 active:scale-95 disabled:opacity-60"
        >
          {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
          Save Changes
        </button>
      </div>
    </form>
  );
}

const inputClass = 'w-full rounded-lg border border-border bg-background px-4 py-2.5 text-sm focus:border-gold focus:outline-none';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-border bg-card p-6 shadow-sm">
      <h2 className="mb-4 font-serif text-lg font-semibold text-espresso">{title}</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">{children}</div>
    </div>
  );
}

function Field({ label, children, full }: { label: string; children: React.ReactNode; full?: boolean }) {
  return (
    <div className={full ? 'sm:col-span-2' : ''}>
      <label className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</label>
      {children}
    </div>
  );
}

function ToggleRow({ label, checked, onChange }: { label: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={cn(
        'flex w-full items-center justify-between rounded-lg border px-4 py-3 text-sm font-medium transition-colors',
        checked ? 'border-gold bg-gold/10 text-espresso' : 'border-border bg-background text-muted-foreground'
      )}
    >
      <span>{label}</span>
      <span className={cn('h-5 w-9 rounded-full p-0.5 transition-colors', checked ? 'bg-gold' : 'bg-muted')}>
        <span className={cn('block h-4 w-4 rounded-full bg-white transition-transform', checked && 'translate-x-4')} />
      </span>
    </button>
  );
}
