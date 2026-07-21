import { APP_URL } from '@/lib/env';

interface BookCtaProps {
  /** Doctor slug; when set, deep-links to the doctor's page in the booking app. */
  slug?: string;
  /**
   * Optional referral/campaign tag propagated to the booking app as `?ref=`.
   * Named `refCode` (not `ref`) because `ref` is a reserved React prop.
   */
  refCode?: string;
  label?: string;
  className?: string;
}

/**
 * Primary call-to-action linking to the booking app.
 * The landing site is public/SEO; booking happens in the app (APP_URL).
 * With a `slug`, it deep-links to `${APP_URL}/dr/{slug}` (the patient app's
 * doctor page), optionally carrying a `?ref=` passthrough for attribution.
 */
export function BookCta({
  slug,
  refCode,
  label = 'Réserver un rendez-vous',
  className = '',
}: BookCtaProps) {
  let href = slug ? `${APP_URL}/dr/${encodeURIComponent(slug)}` : `${APP_URL}/book`;
  if (refCode) {
    href += `?ref=${encodeURIComponent(refCode)}`;
  }

  return (
    <a
      href={href}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brand px-7 py-3 text-base font-semibold text-white shadow-cta transition-all hover:-translate-y-0.5 hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 active:translate-y-0 dark:focus-visible:ring-offset-ink-950 ${className}`}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="h-5 w-5"
      >
        <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
        <path d="M3.5 9.5h17M8 3v3.5M16 3v3.5" />
      </svg>
      {label}
    </a>
  );
}
