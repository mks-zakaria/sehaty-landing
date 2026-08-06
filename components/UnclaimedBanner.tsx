import Link from 'next/link';
import { CONTACT_EMAIL } from '@/lib/env';
import type { Locale } from '@/lib/i18n';

interface UnclaimedBannerProps {
  slug: string;
  locale: Locale;
  labels: {
    unclaimed: string;
    isThisYou: string;
    claimIt: string;
    requestRemoval: string;
    whyPublished: string;
  };
}

/**
 * Shown on pages published from public professional data that the doctor has
 * not yet taken ownership of.
 *
 * Two things it must always offer: a way to claim the page, and a way to have
 * it removed. Publishing a professional's practice listing from public sources
 * is defensible; publishing it with no visible correction or removal route is
 * not — and burying that route in a footer amounts to the same thing.
 *
 * Both actions are `mailto:` links rather than in-page forms. A doctor reading
 * this has no account, and a one-tap email that lands in a monitored inbox gets
 * answered; a form that posts into a queue nobody watches does not.
 */
export function UnclaimedBanner({ slug, locale, labels }: UnclaimedBannerProps) {
  const subject = encodeURIComponent(`Snaptle — ${slug}`);
  const claimHref = `mailto:${CONTACT_EMAIL}?subject=${subject}%20(revendication)`;
  const removalHref = `mailto:${CONTACT_EMAIL}?subject=${subject}%20(retrait)`;

  return (
    <aside
      dir={locale === 'fr' ? 'ltr' : 'rtl'}
      className="mb-6 rounded-2xl border border-amber-300/60 bg-amber-50 p-4 text-sm dark:border-amber-500/30 dark:bg-amber-500/10"
    >
      <p className="font-semibold text-amber-900 dark:text-amber-200">
        {labels.unclaimed}
      </p>
      <p className="mt-1 text-amber-800 dark:text-amber-100/80">
        {labels.isThisYou}
      </p>
      <div className="mt-3 flex flex-wrap gap-3">
        <a
          href={claimHref}
          className="font-semibold text-amber-900 underline underline-offset-2 hover:no-underline dark:text-amber-200"
        >
          {labels.claimIt}
        </a>
        <a
          href={removalHref}
          className="font-semibold text-amber-900/80 underline underline-offset-2 hover:no-underline dark:text-amber-200/80"
        >
          {labels.requestRemoval}
        </a>
        {/* The doctor reading this banner is exactly the person entitled to an
            explanation, and the footer is a long way down a long page. */}
        <Link
          href="/privacy#fiches-importees"
          className="font-semibold text-amber-900/70 underline underline-offset-2 hover:no-underline dark:text-amber-200/70"
        >
          {labels.whyPublished}
        </Link>
      </div>
    </aside>
  );
}
