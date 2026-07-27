'use client';

import { useEffect } from 'react';

interface LandingBeaconProps {
  slug: string;
  /** Public API base — passed in from the server so no NEXT_PUBLIC_ var is needed. */
  apiUrl: string;
}

/** Coarse traffic bucket. Never the full referrer, which can carry a search query. */
function trafficSource(): string {
  const params = new URLSearchParams(window.location.search);
  if (params.get('src') === 'qr') return 'qr';
  const ref = document.referrer;
  if (!ref) return 'direct';
  try {
    const host = new URL(ref).hostname.replace(/^www\./, '');
    if (host.includes('google')) return 'google';
    if (host.includes('whatsapp')) return 'whatsapp';
    if (host.includes('facebook')) return 'facebook';
    if (host.includes('instagram')) return 'instagram';
    return 'other';
  } catch {
    return 'other';
  }
}

function send(apiUrl: string, slug: string, type: string, source?: string): void {
  const body = JSON.stringify({ slug, type, source });
  // sendBeacon survives the page being unloaded by a tel: or wa.me navigation —
  // which is exactly when the events that matter most are fired.
  if (navigator.sendBeacon) {
    navigator.sendBeacon(
      `${apiUrl}/api/v1/events`,
      new Blob([body], { type: 'application/json' }),
    );
    return;
  }
  void fetch(`${apiUrl}/api/v1/events`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
    keepalive: true,
  }).catch(() => {
    // Telemetry must never surface as an error on a doctor's public page.
  });
}

/**
 * Records the page view and CTA taps for a doctor's public page.
 *
 * These counts are the evidence behind the upsell three months later — "340
 * views, 22 taps on Appeler" — so they have to be collected from the first
 * published page, not retrofitted once someone asks for a report.
 *
 * CTA taps are captured by delegation on the document rather than by wiring
 * handlers into each link: the links stay plain `<a href>` elements that work
 * with no JavaScript, which matters because calling the cabinet is the page's
 * primary purpose.
 */
export function LandingBeacon({ slug, apiUrl }: LandingBeaconProps) {
  useEffect(() => {
    const source = trafficSource();
    send(apiUrl, slug, source === 'qr' ? 'QR_SCAN' : 'PAGE_VIEW', source);

    const onClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement | null)?.closest?.('a');
      const href = link?.getAttribute('href');
      if (!href) return;

      if (href.startsWith('tel:')) send(apiUrl, slug, 'CALL_CLICK', source);
      else if (href.includes('wa.me')) send(apiUrl, slug, 'WHATSAPP_CLICK', source);
      else if (href.includes('google.com/maps')) send(apiUrl, slug, 'DIRECTIONS_CLICK', source);
      else if (href.includes('/dr/') && href.startsWith('http'))
        send(apiUrl, slug, 'BOOK_CLICK', source);
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, [slug, apiUrl]);

  return null;
}
