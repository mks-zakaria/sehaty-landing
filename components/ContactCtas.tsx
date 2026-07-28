import type { Doctor } from '@/lib/doctors';
import { directionsHref, telHref, whatsappHref } from '@/lib/format';

interface ContactCtasProps {
  doctor: Doctor;
  labels: { call: string; whatsapp: string; directions: string };
  className?: string;
}

function IconPhone() {
  return (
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
  );
}

function IconWhatsapp() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
      <path d="M12 2a10 10 0 0 0-8.6 15l-1.3 4.7 4.8-1.3A10 10 0 1 0 12 2Zm0 1.8a8.2 8.2 0 1 1-4.2 15.2l-.3-.2-2.8.8.8-2.7-.2-.3A8.2 8.2 0 0 1 12 3.8Zm-3.1 4c-.2 0-.5.1-.7.4-.2.3-.9.9-.9 2.1s.9 2.5 1 2.6c.1.2 1.7 2.8 4.3 3.8 2.1.8 2.6.7 3 .6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.6-.3-1.5-.7c-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.8 6.8 0 0 1-2-1.2 7.5 7.5 0 0 1-1.4-1.7c-.1-.3 0-.4.1-.5l.4-.5.3-.5v-.4l-.7-1.7c-.2-.4-.4-.4-.5-.4Z" />
    </svg>
  );
}

function IconPin() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5">
      <path
        fillRule="evenodd"
        d="M10 2a6 6 0 0 0-6 6c0 4.2 5.2 9.4 5.4 9.6a.8.8 0 0 0 1.2 0C10.8 17.4 16 12.2 16 8a6 6 0 0 0-6-6Zm0 8a2 2 0 1 1 0-4 2 2 0 0 1 0 4Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

/**
 * The doctor page's primary actions: call, WhatsApp, directions.
 *
 * These — not booking — are what a patient does after scanning the waiting-room
 * QR, and they are what the printed page promises. Each is rendered only when
 * the doctor actually supplied the underlying field, so a sparse profile
 * degrades to fewer buttons rather than to dead links.
 *
 * `whatsapp` falls back to the mobile number: a cabinet that gave a mobile
 * almost always has WhatsApp on it, and the link is harmless if not.
 */
export function ContactCtas({ doctor, labels, className = '' }: ContactCtasProps) {
  const tel = telHref(doctor.phone_fixe ?? doctor.phone_mobile);
  const whatsapp = whatsappHref(doctor.whatsapp ?? doctor.phone_mobile);
  const directions = directionsHref(doctor.lat, doctor.lng, doctor.address, doctor.geo_precision);

  if (!tel && !whatsapp && !directions) return null;

  const secondary =
    'inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full border border-slate-300 px-5 py-3 text-sm font-semibold text-brand transition-colors hover:border-brand hover:bg-brand/5 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 dark:border-ink-700 dark:text-brand-light dark:hover:border-brand-light dark:hover:bg-brand-light/10 dark:focus-visible:ring-offset-ink-950';

  return (
    <div className={`flex flex-wrap gap-3 ${className}`}>
      {tel && (
        <a
          href={tel}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white shadow-cta transition-all hover:-translate-y-0.5 hover:bg-brand-dark focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-mint focus-visible:ring-offset-2 active:translate-y-0 dark:focus-visible:ring-offset-ink-950"
        >
          <IconPhone />
          {labels.call}
        </a>
      )}
      {whatsapp && (
        <a
          href={whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={secondary}
        >
          <IconWhatsapp />
          {labels.whatsapp}
        </a>
      )}
      {directions && (
        <a
          href={directions}
          target="_blank"
          rel="noopener noreferrer"
          className={secondary}
        >
          <IconPin />
          {labels.directions}
        </a>
      )}
    </div>
  );
}
