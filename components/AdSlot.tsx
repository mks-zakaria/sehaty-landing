import { ADS_PREVIEW } from '@/lib/env';

/**
 * A reserved advertising placement.
 *
 * The positions are decided now, while the page is being laid out, because
 * retrofitting advertising into a finished article template is how you end up
 * with a banner between a symptom and its warning sign. Nothing is sold yet, so
 * nothing renders: an empty dashed box labelled "your ad here" on a page a
 * doctor is shown at their desk says the product is unfinished, and it pushes
 * the content a reader came for further down for no one's benefit.
 *
 * Set `NEXT_PUBLIC_ADS_PREVIEW=1` to outline every slot while working on the
 * layout. When a real network is wired in, this component is the only place
 * that has to change, and every placement lights up at once.
 *
 * `label` is not shown to readers — it names the placement for whoever fills
 * it, and it is what the outline shows in preview.
 */
export function AdSlot({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  if (!ADS_PREVIEW) return null;

  return (
    <div
      // Marked as an ad in the markup from the first day it exists, so a reader
      // using a screen reader is never told a banner is part of the article.
      role="complementary"
      aria-label="Publicité"
      data-ad-slot={label}
      className={`flex min-h-24 items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-slate-50/60 p-4 text-center text-xs uppercase tracking-wide text-slate-400 dark:border-ink-600 dark:bg-white/5 dark:text-slate-500 ${className ?? ''}`}
    >
      {label}
    </div>
  );
}
