import type { FaqItem, ServiceItem } from '@/lib/doctors';
import type { Locale } from '@/lib/i18n';
import { formatMad } from '@/lib/format';

/**
 * The blocks a personalised page can show, on top of the ones every page has.
 *
 * Each renders nothing when it has no content, so a free page simply produces a
 * shorter document rather than a row of empty headings — and the same component
 * serves both tiers without a branch at the call site.
 */

const HEADING =
  'text-lg font-semibold tracking-tight text-brand-dark dark:text-white';

interface ServicesProps {
  services: ServiceItem[];
  /** Heading differs by specialty: "Soins et tarifs" vs "Examens cardiaques". */
  label: string;
  locale: Locale;
}

export function ServicesSection({ services, label, locale }: ServicesProps) {
  if (services.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className={HEADING}>{label}</h2>
      <dl className="mt-3 divide-y divide-slate-200/70 overflow-hidden rounded-2xl border border-slate-200/70 dark:divide-ink-700 dark:border-ink-700">
        {services.map((service) => (
          <div
            key={service.label}
            className="flex items-center justify-between gap-4 px-4 py-2.5 text-sm"
          >
            <dt className="text-brand-dark dark:text-white">{service.label}</dt>
            <dd className="shrink-0 tabular-nums text-slate-600 dark:text-slate-300">
              {/* A doctor who publishes no price shows none — an invented
                  figure on a public page is worse than a blank. */}
              {service.price != null ? formatMad(service.price, locale) : '—'}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export function EquipmentSection({
  equipment,
  label,
}: {
  equipment: string[];
  label: string;
}) {
  if (equipment.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className={HEADING}>{label}</h2>
      <ul className="mt-3 flex flex-wrap gap-2">
        {equipment.map((item) => (
          <li
            key={item}
            className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700 dark:border-ink-700 dark:bg-ink-800 dark:text-slate-200"
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FaqSection({ faq, label }: { faq: FaqItem[]; label: string }) {
  if (faq.length === 0) return null;

  return (
    <section className="mt-10">
      <h2 className={HEADING}>{label}</h2>
      <div className="mt-3 space-y-3">
        {faq.map((entry) => (
          // <details> rather than JS state: it works before hydration and is
          // keyboard-accessible for free.
          <details
            key={entry.question}
            className="rounded-2xl border border-slate-200/70 px-4 py-3 dark:border-ink-700"
          >
            <summary className="cursor-pointer text-sm font-medium text-brand-dark dark:text-white">
              {entry.question}
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              {entry.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
