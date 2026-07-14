import { APP_URL } from '@/lib/env';

interface BookCtaProps {
  /** Doctor slug; when set, deep-links to the booking flow for that doctor. */
  slug?: string;
  label?: string;
  className?: string;
}

/**
 * Primary call-to-action linking to the booking app.
 * The landing site is public/SEO; booking happens in the app (APP_URL).
 */
export function BookCta({
  slug,
  label = 'Réserver un rendez-vous',
  className = '',
}: BookCtaProps) {
  const href = slug
    ? `${APP_URL}/book?doctor=${encodeURIComponent(slug)}`
    : `${APP_URL}/book`;

  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-lg bg-brand px-6 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-brand-dark focus:outline-none focus:ring-2 focus:ring-brand-mint focus:ring-offset-2 ${className}`}
    >
      {label}
    </a>
  );
}
