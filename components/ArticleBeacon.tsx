'use client';

import { useEffect } from 'react';

/**
 * Counts an article read, and which channel it arrived from.
 *
 * The reason this exists: topic selection was running on published disease
 * prevalence, which measures who is ill rather than who is searching. Those are
 * different populations, and only our own traffic can tell them apart.
 *
 * The channel matters as much as the count. An article that ranks on Google and
 * one that travels on WhatsApp are different articles — the first answers a
 * question someone typed, the second makes a claim someone forwards — and until
 * this is recorded, both are just "views".
 *
 * Never the full referrer, only a coarse bucket. The query someone typed before
 * landing on an article about depression is health data about that person.
 */

function channel(): string {
  const params = new URLSearchParams(window.location.search);
  if (params.get('src')) return params.get('src')!.slice(0, 32);
  const ref = document.referrer;
  if (!ref) return 'direct';
  try {
    const host = new URL(ref).hostname.replace(/^www\./, '');
    if (host.includes('google')) return 'google';
    if (host.includes('whatsapp')) return 'whatsapp';
    if (host.includes('facebook') || host.includes('fb.')) return 'facebook';
    if (host.includes('instagram')) return 'instagram';
    if (host.includes('tiktok')) return 'tiktok';
    if (host.includes('youtube')) return 'youtube';
    // Our own pages linking to each other are not an acquisition channel.
    if (host.includes(window.location.hostname)) return 'internal';
    return 'other';
  } catch {
    return 'other';
  }
}

/** Fire-and-forget. Nothing here is worth failing a reader's page for. */
export function sendArticleEvent(
  apiUrl: string,
  slug: string,
  type: string,
  extra: { doctor_id?: number } = {},
): void {
  const body = JSON.stringify({ type, source: channel(), ...extra });
  const url = `${apiUrl}/api/v1/articles/${encodeURIComponent(slug)}/events`;
  // sendBeacon survives the page being unloaded — which is exactly what happens
  // on the event that matters most, a reader leaving for a doctor's page.
  if (navigator.sendBeacon) {
    navigator.sendBeacon(url, new Blob([body], { type: 'application/json' }));
    return;
  }
  void fetch(url, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body,
    keepalive: true,
  }).catch(() => undefined);
}

export function ArticleBeacon({ slug, apiUrl }: { slug: string; apiUrl: string }) {
  useEffect(() => {
    sendArticleEvent(apiUrl, slug, 'PAGE_VIEW');
  }, [slug, apiUrl]);

  return null;
}
