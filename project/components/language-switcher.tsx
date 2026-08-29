'use client';

import { useLanguage } from '@/lib/language-context';
import { Globe } from 'lucide-react';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  return (
    <div className={cn('flex items-center gap-1 rounded-full border border-border/60 p-0.5', className)}>
      <Globe className="ml-2 h-3.5 w-3.5 text-muted-foreground" />
      <button
        onClick={() => setLanguage('en')}
        className={cn(
          'rounded-full px-2.5 py-1 text-xs font-medium transition-all',
          language === 'en'
            ? 'bg-gold-gradient text-espresso shadow-sm'
            : 'text-muted-foreground hover:text-foreground'
        )}
        aria-label="Switch to English"
      >
        EN
      </button>
      <button
        onClick={() => setLanguage('sw')}
        className={cn(
          'rounded-full px-2.5 py-1 text-xs font-medium transition-all',
          language === 'sw'
            ? 'bg-gold-gradient text-espresso shadow-sm'
            : 'text-muted-foreground hover:text-foreground'
        )}
        aria-label="Switch to Kiswahili"
      >
        SW
      </button>
    </div>
  );
}
