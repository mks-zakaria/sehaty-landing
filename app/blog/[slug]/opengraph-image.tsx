import { ImageResponse } from 'next/og';
import { getArticle } from '@/lib/articles';

/**
 * Per-article share card.
 *
 * The blog is the surface the growth plan pushes on Facebook and TikTok, and a
 * share of an article previously rendered with no image at all. A card carrying
 * the article's own title is the difference between a link someone scrolls past
 * and one they open.
 *
 * `getArticle` already degrades to null on an API blip rather than throwing, so
 * a momentary outage yields the brand card instead of failing the build.
 */

export const alt = 'Snaptle';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticle(slug);
  const title = article?.title ?? 'Snaptle';
  const rtl = article?.locale === 'ar' || article?.locale === 'ary';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          backgroundColor: '#ffffff',
          backgroundImage: 'linear-gradient(160deg, #ffffff 0%, #eaf2fa 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
          <svg width="60" height="60" viewBox="0 0 512 512">
            <rect width="512" height="512" rx="115" fill="#2b73b3" />
            <path
              d="M256 80c-70.7 0-128 57.3-128 128 0 96 112 216 123.4 228 2.5 2.6 6.7 2.6 9.2 0C272 424 384 304 384 208c0-70.7-57.3-128-128-128Z"
              fill="#ffffff"
            />
            <path d="M232 112h48v64h64v48h-64v64h-48v-64h-64v-48h64v-64Z" fill="#34b3a0" />
          </svg>
          <div style={{ fontSize: 38, fontWeight: 700, color: '#1b3d5e' }}>Snaptle</div>
        </div>

        <div
          style={{
            display: 'flex',
            fontSize: title.length > 90 ? 54 : 68,
            fontWeight: 700,
            color: '#1b3d5e',
            lineHeight: 1.18,
            direction: rtl ? 'rtl' : 'ltr',
          }}
        >
          {title}
        </div>

        {/* Named on the card, because who stands behind health writing is the
            first thing a reader weighs — and the one thing a bare link hides. */}
        <div style={{ display: 'flex', fontSize: 30, color: '#475569' }}>
          {article?.author_name ? `Par ${article.author_name}` : 'Santé, vérifiée par des médecins'}
        </div>
      </div>
    ),
    { ...size },
  );
}
