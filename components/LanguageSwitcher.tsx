'use client';

import { useRouter } from 'next/navigation';
import { useTransition } from 'react';
import { LOCALES, LOCALE_COOKIE, localeLabels, type Locale } from '@/lib/i18n';

/**
 * Segmented language switcher. Writes the chosen locale to the `lang` cookie
 * (one year) and refreshes the route so the server components re-render in the
 * new language — no URL change, so printed QR links stay valid.
 */
export function LanguageSwitcher({
  current,
  label,
}: {
  current: Locale;
  label: string;
}) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  function choose(locale: Locale) {
    if (locale === current) return;
    document.cookie = `${LOCALE_COOKIE}=${locale};path=/;max-age=31536000;samesite=lax`;
    startTransition(() => router.refresh());
  }

  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex items-center gap-0.5 rounded-full border border-slate-200/80 bg-white/70 p-0.5 text-xs font-semibold backdrop-blur dark:border-ink-700 dark:bg-white/5"
      data-pending={isPending ? '' : undefined}
    >
      {LOCALES.map((locale) => {
        const active = locale === current;
        return (
          <button
            key={locale}
            type="button"
            lang={locale}
            aria-pressed={active}
            onClick={() => choose(locale)}
            className={
              active
                ? 'rounded-full bg-brand px-2.5 py-1 text-white shadow-sm'
                : 'rounded-full px-2.5 py-1 text-slate-500 transition-colors hover:text-brand dark:text-slate-400 dark:hover:text-brand-light'
            }
          >
            {localeLabels[locale]}
          </button>
        );
      })}
    </div>
  );
}
