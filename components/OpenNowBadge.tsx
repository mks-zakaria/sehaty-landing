'use client';

import { useEffect, useState } from 'react';
import type { OpeningHours } from '@/lib/doctors';
import { isOpenNow } from '@/lib/format';

interface OpenNowBadgeProps {
  hours: OpeningHours[];
  /** The cabinet's IANA zone — "open" is relative to it, not to the viewer. */
  timezone: string;
  labels: { openNow: string; closedNow: string };
}

/**
 * "Ouvert / Fermé maintenant" pill.
 *
 * Deliberately a client component computing on mount. These pages are
 * statically generated and served from the CDN, so anything derived from "now"
 * on the server would be frozen at build time and confidently wrong — a page
 * built on Tuesday morning would tell every visitor the cabinet is open.
 *
 * Rendering nothing on the first pass also sidesteps a hydration mismatch:
 * server and client would otherwise disagree about the current time.
 */
export function OpenNowBadge({ hours, timezone, labels }: OpenNowBadgeProps) {
  const [open, setOpen] = useState<boolean | null>(null);

  useEffect(() => {
    const update = () => setOpen(isOpenNow(hours, timezone));
    update();
    // Re-check each minute so a page left open crosses the closing time.
    const timer = setInterval(update, 60_000);
    return () => clearInterval(timer);
  }, [hours, timezone]);

  if (open === null) return null;

  return (
    <span
      className={
        open
          ? 'inline-flex items-center gap-1.5 rounded-full border border-brand-mint/30 bg-brand-mint/10 px-3 py-1 text-xs font-semibold text-brand-mint-deep dark:border-brand-mint/25 dark:bg-brand-mint/15 dark:text-brand-mint'
          : 'inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500 dark:border-ink-700 dark:bg-ink-800 dark:text-slate-400'
      }
    >
      <span
        aria-hidden
        className={`h-1.5 w-1.5 rounded-full ${open ? 'bg-brand-mint' : 'bg-slate-400'}`}
      />
      {open ? labels.openNow : labels.closedNow}
    </span>
  );
}
