import QRCode from 'qrcode';

/**
 * Renders a QR code encoding this page's canonical landing URL, so the doctor
 * can display or reprint it. The QR is generated server-side (SSR) as a data
 * URI — no client JS, no external requests.
 */
export async function DoctorQr({
  url,
  labels,
}: {
  url: string;
  labels: { title: string; hint: string; alt: string };
}) {
  let dataUri: string;
  try {
    dataUri = await QRCode.toDataURL(url, {
      margin: 1,
      width: 160,
      color: { dark: '#1b3d5e', light: '#ffffff' },
    });
  } catch {
    return null;
  }

  return (
    <div className="flex flex-col items-center gap-4 rounded-2xl border border-slate-200/70 bg-slate-50/60 p-5 text-center sm:flex-row sm:items-center sm:gap-5 sm:text-left dark:border-ink-700 dark:bg-ink-900/60">
      {/* Always on a white tile so the QR stays scannable in dark mode */}
      <div className="shrink-0 rounded-xl bg-white p-2 shadow-soft">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={dataUri}
          alt={labels.alt}
          width={120}
          height={120}
          className="h-28 w-28 rounded-md"
        />
      </div>
      <div>
        <p className="text-sm font-semibold text-brand-dark dark:text-white">
          {labels.title}
        </p>
        <p className="mt-1 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
          {labels.hint}
        </p>
      </div>
    </div>
  );
}
