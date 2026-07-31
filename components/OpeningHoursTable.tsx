import type { OpeningHours } from '@/lib/doctors';
import type { Locale } from '@/lib/i18n';
import type { ToneClasses } from '@/lib/layouts';
import { SECTION_TONES } from '@/lib/layouts';
import { formatRanges, fullWeek, weekdayName } from '@/lib/format';
import { OpenNowBadge } from './OpenNowBadge';

interface OpeningHoursTableProps {
  hours: OpeningHours[];
  timezone: string;
  locale: Locale;
  labels: {
    hours: string;
    openNow: string;
    closedNow: string;
    closedDay: string;
  };
  /** The design's section rhythm; `roomy` when unstated. */
  tone?: ToneClasses;
}

/**
 * The cabinet's week, Monday to Sunday.
 *
 * Closed days are printed explicitly rather than omitted — a missing row reads
 * as a data error, while "Fermé" reads as information. Renders nothing at all
 * when the doctor has no hours on file, so an incomplete profile shows a
 * shorter page instead of an empty table.
 *
 * Times are wall-clock in the cabinet's own timezone; only the live open/closed
 * badge needs to know that, and it computes client-side.
 */
export function OpeningHoursTable({
  hours,
  timezone,
  locale,
  labels,
  tone = SECTION_TONES.roomy,
}: OpeningHoursTableProps) {
  if (hours.length === 0) return null;

  return (
    <section className={tone.section}>
      <div className="flex flex-wrap items-center gap-3">
        <h2 className={tone.heading}>{labels.hours}</h2>
        <OpenNowBadge
          hours={hours}
          timezone={timezone}
          labels={{ openNow: labels.openNow, closedNow: labels.closedNow }}
        />
      </div>

      <dl className="mt-3 divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-200/70 dark:divide-ink-700 dark:border-ink-700">
        {fullWeek(hours).map(({ weekday, ranges }) => {
          const closed = ranges.length === 0;
          return (
            <div
              key={weekday}
              className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm"
            >
              <dt
                className={
                  closed
                    ? 'text-slate-400 dark:text-slate-500'
                    : 'font-medium text-brand-dark dark:text-white'
                }
              >
                {weekdayName(weekday, locale)}
              </dt>
              <dd
                className={
                  closed
                    ? 'text-slate-400 dark:text-slate-500'
                    : 'tabular-nums text-slate-600 dark:text-slate-300'
                }
              >
                {closed ? labels.closedDay : formatRanges(ranges, locale)}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
