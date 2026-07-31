import type { Doctor } from '@/lib/doctors';
import { telHref, whatsappHref } from '@/lib/format';
import { BookCta } from './BookCta';

/**
 * The mobile action bar, fixed to the bottom of every design.
 *
 * What someone does in the ten seconds after scanning a waiting-room QR is call
 * the cabinet, so calling leads and it is always reachable without scrolling.
 * This is the one part of the page that no design gets to move: a doctor who
 * chose the design they liked best must not thereby lose the button that makes
 * their phone ring.
 *
 * Falls back to the booking deep-link for a doctor with no number on file, and to
 * a plain explanation when a lapsed subscription has switched booking off — the
 * page, the QR and the phone number keep working in that state.
 */
export function DoctorStickyBar({
  doctor,
  refTag,
  labels,
}: {
  doctor: Doctor;
  refTag?: string;
  labels: {
    call: string;
    whatsapp: string;
    book: string;
    bookingUnavailable: string;
  };
}) {
  // Same fallback order as ContactCtas, so the bar and the buttons above it can
  // never offer different numbers.
  const tel = telHref(doctor.phone_fixe ?? doctor.phone_mobile);
  const whatsapp = whatsappHref(doctor.whatsapp ?? doctor.phone_mobile);

  return (
    <div className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-slate-200/70 bg-white/85 px-4 pt-3 backdrop-blur-xl sm:hidden dark:border-ink-700 dark:bg-ink-950/85">
      {tel ? (
        <div className="flex gap-2">
          <a
            href={tel}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-base font-semibold text-white shadow-cta transition-colors hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 dark:focus-visible:ring-offset-ink-950"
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
              <path d="M6.5 3.5h3l1.5 4-2 1.5a12 12 0 0 0 6 6l1.5-2 4 1.5v3a2 2 0 0 1-2.2 2A17 17 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2Z" />
            </svg>
            {labels.call}
          </a>
          {whatsapp && (
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={labels.whatsapp}
              className="inline-flex min-h-12 w-14 items-center justify-center rounded-full border border-slate-300 text-brand transition-colors hover:border-brand hover:bg-brand/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 dark:border-ink-700 dark:text-brand-light dark:focus-visible:ring-offset-ink-950"
            >
              <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Zm0 1.8a8.2 8.2 0 1 1-4.2 15.2l-.3-.2-2.8.8.8-2.7-.2-.3A8.2 8.2 0 0 1 12 3.8Zm-3.1 4c-.2 0-.5.1-.7.4-.2.3-.9.9-.9 2.1s.9 2.5 1 2.6c.1.2 1.7 2.8 4.3 3.8 2.1.8 2.6.7 3 .6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.6-.3-1.5-.7c-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.8 6.8 0 0 1-2-1.2 7.5 7.5 0 0 1-1.4-1.7c-.1-.3 0-.4.1-.5l.4-.5.3-.5v-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4Z" />
              </svg>
            </a>
          )}
        </div>
      ) : doctor.booking_enabled ? (
        <BookCta
          slug={doctor.slug}
          refCode={refTag}
          label={labels.book}
          className="w-full"
        />
      ) : (
        <p className="py-2 text-center text-sm text-slate-500 dark:text-slate-400">
          {labels.bookingUnavailable}
        </p>
      )}
    </div>
  );
}
