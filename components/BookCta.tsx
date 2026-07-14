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
      className={`inline-flex items-center justify-center rounded-lg bg-brand px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-mint focus:ring-offset-2 ${className}`}
    >
      {label}
    </a>
  );
}
