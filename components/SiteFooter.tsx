import Link from 'next/link';
import { getLocale } from '@/lib/locale.server';
import { getDictionary } from '@/lib/dictionaries';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

/**
 * Global site footer shown on every landing page (mounted in the root layout).
 * Carries the brand line, the localized legal links and a language switcher so
 * the site can be read in French, Arabic or Darija from anywhere — including
 * the standalone legal pages. Theme-aware, RTL-safe (logical properties).
 */
export async function SiteFooter() {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const legalLinks = [
    { href: '/terms', label: t.legalLinks.terms },
    { href: '/privacy', label: t.legalLinks.privacy },
    { href: '/review-policy', label: t.legalLinks.reviewPolicy },
    { href: '/right-of-reply', label: t.legalLinks.rightOfReply },
  ];

  return (
    <footer className="mt-16 border-t border-slate-100 bg-white dark:border-ink-800 dark:bg-ink-950">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-6 px-6 py-10 text-center">
        <nav
          aria-label={t.footer.legalNav}
          className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm"
        >
          <Link
            href="/"
            className="font-medium text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-white"
          >
            {t.nav.home}
          </Link>
          {legalLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-medium text-slate-500 hover:text-brand dark:text-slate-400 dark:hover:text-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <LanguageSwitcher current={locale} label={t.switcher.label} />
        <p className="text-sm text-slate-400 dark:text-slate-500">
          © {new Date().getFullYear()} {t.footer.copyright}
        </p>
      </div>
    </footer>
  );
}
