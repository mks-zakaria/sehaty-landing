import QRCode from 'qrcode';

/**
 * Renders a QR code encoding this page's canonical landing URL, so the doctor
 * can display or reprint it. The QR is generated server-side (SSR) as a data
 * URI — no client JS, no external requests.
 */
export async function DoctorQr({ url }: { url: string }) {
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
    <div className="flex flex-col items-center gap-3 rounded-xl border border-slate-100 bg-white p-5 text-center sm:flex-row sm:items-center sm:text-left">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={dataUri}
        alt="QR code vers cette page"
        width={120}
        height={120}
        className="h-28 w-28 shrink-0 rounded-lg"
      />
      <div>
        <p className="text-sm font-semibold text-brand-dark">
          Partagez cette page
        </p>
        <p className="mt-1 text-sm text-slate-500">
          Scannez ou affichez ce QR code pour ouvrir votre page Sehaty.
        </p>
      </div>
    </div>
  );
}
