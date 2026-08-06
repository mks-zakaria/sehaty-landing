import Link from 'next/link';
import { BookCta } from '@/components/BookCta';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { APP_URL } from '@/lib/env';
import { getLocale } from '@/lib/locale.server';
import { getDictionary } from '@/lib/dictionaries';

/* --- Inline SVG icons (no external assets) --- */

function LogoMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg aria-hidden viewBox="0 0 32 32" fill="none" className={className}>
      <rect width="32" height="32" rx="9" fill="#2b73b3" />
      {/* A pin, not a heart: what the directory promises is a doctor *near
          you*, and a pin silhouette still reads at 32px where a heart with a
          small cross on top collapses into a blob. Mirrors app/icon.svg. */}
      <path
        d="M16 5c-4.42 0-8 3.58-8 8 0 6 7 13.5 7.71 14.25.16.16.42.16.58 0C17 26.5 24 19 24 13c0-4.42-3.58-8-8-8Z"
        fill="#ffffff"
      />
      <path d="M14.5 7h3v4h4v3h-4v4h-3v-4h-4v-3h4V7Z" fill="#34b3a0" />
    </svg>
  );
}

function IconSearch() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
      <path d="M11 8.5v5M8.5 11h5" />
    </svg>
  );
}

function IconMapPin() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function IconCalendar() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" />
      <path d="m9.5 14.5 2 2 3.5-3.5" />
    </svg>
  );
}

function IconBell() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6">
      <path d="M18 9a6 6 0 1 0-12 0c0 6-2.5 7-2.5 7h17S18 15 18 9Z" />
      <path d="M10 20a2.2 2.2 0 0 0 4 0" />
    </svg>
  );
}

function IconShield() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <path d="M12 3 5 5.5v5c0 4.5 3 8.2 7 10 4-1.8 7-5.5 7-10v-5L12 3Z" />
      <path d="m9 11.5 2.2 2.2L15.5 9.5" />
    </svg>
  );
}

function IconClock() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </svg>
  );
}

function IconFlag() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <path d="M5 21V4.5" />
      <path d="M5 5c4.5-2.5 9 2.5 14 0v9c-5 2.5-9.5-2.5-14 0" />
    </svg>
  );
}

const FEATURE_ICONS = [
  <IconSearch key="search" />,
  <IconMapPin key="map" />,
  <IconCalendar key="calendar" />,
  <IconBell key="bell" />,
];

export default async function HomePage() {
  const locale = await getLocale();
  const t = getDictionary(locale);
  const features = t.features.items.map((item, i) => ({ ...item, icon: FEATURE_ICONS[i] }));

  return (
    <>
      {/* Glass top nav */}
      <header className="sticky top-0 z-40 border-b border-brand-dark/5 bg-white/70 backdrop-blur-xl dark:border-white/10 dark:bg-ink-950/70">
        <nav
          aria-label={t.nav.home}
          className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-6"
        >
          <Link href="/" className="flex items-center gap-2.5" aria-label={`Snaptle — ${t.nav.home}`}>
            <LogoMark />
            <span className="text-lg font-bold tracking-tight text-brand-dark dark:text-white">
              Snaptle
            </span>
          </Link>
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 sm:flex dark:text-slate-300">
            <a href="#fonctionnalites" className="transition-colors hover:text-brand dark:hover:text-brand-light">
              {t.nav.features}
            </a>
            <a href="#comment-ca-marche" className="transition-colors hover:text-brand dark:hover:text-brand-light">
              {t.nav.howItWorks}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <LanguageSwitcher current={locale} label={t.switcher.label} />
            <a
              href={`${APP_URL}/book`}
              className="hidden min-h-11 items-center justify-center rounded-full bg-brand px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 sm:inline-flex dark:focus-visible:ring-offset-ink-950"
            >
              {t.nav.openApp}
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section className="aurora relative overflow-hidden">
          <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-5 pb-20 pt-16 text-center sm:px-6 sm:pb-28 sm:pt-24">
            <span className="animate-rise inline-flex items-center gap-2 rounded-full border border-brand-mint/30 bg-brand-mint/10 px-4 py-1.5 text-sm font-semibold text-brand-mint-deep dark:border-brand-mint/25 dark:bg-brand-mint/15 dark:text-brand-mint">
              <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand-mint" />
              {t.hero.badge}
            </span>
            <h1 className="animate-rise rise-1 text-fluid-hero text-brand-dark dark:text-white">
              {t.hero.titleLead}
              <br />
              <span className="bg-gradient-to-r from-brand to-brand-mint bg-clip-text text-transparent dark:from-brand-light">
                {t.hero.titleHighlight}
              </span>
            </h1>
            <p className="animate-rise rise-2 max-w-2xl text-fluid-lead text-slate-600 dark:text-slate-300">
              {t.hero.subtitle}
            </p>
            <div className="animate-rise rise-3 mt-2 flex flex-col items-center gap-3 sm:flex-row">
              <BookCta label={t.hero.ctaBook} />
              <a
                href="#comment-ca-marche"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-300 bg-white/60 px-6 text-base font-semibold text-brand-dark backdrop-blur transition-colors hover:border-brand hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 dark:border-ink-700 dark:bg-white/5 dark:text-slate-200 dark:hover:border-brand-light dark:hover:text-brand-light dark:focus-visible:ring-offset-ink-950"
              >
                {t.hero.ctaHow}
              </a>
            </div>

            {/* Social-proof / trust strip */}
            <ul className="animate-rise rise-4 mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm font-medium text-slate-500 dark:text-slate-400">
              <li className="flex items-center gap-2">
                <span className="text-brand-mint-deep dark:text-brand-mint">
                  <IconShield />
                </span>
                {t.hero.trustVerified}
              </li>
              <li className="flex items-center gap-2">
                <span className="text-brand-mint-deep dark:text-brand-mint">
                  <IconClock />
                </span>
                {t.hero.trust247}
              </li>
              <li className="flex items-center gap-2">
                <span className="text-brand-mint-deep dark:text-brand-mint">
                  <IconFlag />
                </span>
                {t.hero.trustEverywhere}
              </li>
            </ul>
          </div>
        </section>

        {/* Feature cards */}
        <section
          id="fonctionnalites"
          className="scroll-mt-20 border-t border-slate-100 bg-slate-50/60 dark:border-ink-800 dark:bg-ink-900/50"
        >
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
            <h2 className="text-fluid-h2 text-center text-brand-dark dark:text-white">
              {t.features.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-slate-600 dark:text-slate-300">
              {t.features.subheading}
            </p>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="group rounded-2xl border border-slate-200/70 bg-white p-6 shadow-soft transition-shadow hover:shadow-lift dark:border-ink-700 dark:bg-ink-800"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand/10 text-brand transition-colors group-hover:bg-brand group-hover:text-white dark:bg-brand-light/15 dark:text-brand-light dark:group-hover:bg-brand-light dark:group-hover:text-ink-950">
                    {f.icon}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold tracking-tight text-brand-dark dark:text-white">
                    {f.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {f.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="comment-ca-marche" className="scroll-mt-20">
          <div className="mx-auto max-w-6xl px-5 py-16 sm:px-6 sm:py-24">
            <h2 className="text-fluid-h2 text-center text-brand-dark dark:text-white">
              {t.steps.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-center text-slate-600 dark:text-slate-300">
              {t.steps.subheading}
            </p>
            <ol className="mt-12 grid gap-10 sm:grid-cols-3 sm:gap-6">
              {t.steps.items.map((s, i) => (
                <li key={s.title} className="relative text-center sm:text-start">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-light text-lg font-bold text-white shadow-cta sm:mx-0">
                    {i + 1}
                  </div>
                  <h3 className="mt-4 text-lg font-semibold tracking-tight text-brand-dark dark:text-white">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {s.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Closing CTA band */}
        <section className="px-5 pb-16 sm:px-6 sm:pb-24">
          <div className="aurora mx-auto max-w-5xl overflow-hidden rounded-3xl border border-brand/15 bg-gradient-to-br from-brand/5 via-white to-brand-mint/5 px-6 py-14 text-center shadow-soft dark:border-ink-700 dark:from-ink-800 dark:via-ink-900 dark:to-ink-800">
            <h2 className="text-fluid-h2 text-brand-dark dark:text-white">
              {t.closing.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-lg text-slate-600 dark:text-slate-300">
              {t.closing.subtitle}
            </p>
            <div className="mt-8 flex justify-center">
              <BookCta label={t.closing.cta} />
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
