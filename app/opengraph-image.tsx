import { ImageResponse } from 'next/og';

/**
 * The card Facebook, LinkedIn and X render when someone shares the site.
 *
 * There was none, and `twitter.card` was `summary` — so a share showed a bare
 * link with no image, which is the cheapest possible way to lose a click on the
 * two surfaces the growth plan actually runs on. Generated rather than a static
 * PNG so the wordmark and palette follow the app instead of drifting from it.
 */

export const alt = 'Snaptle — trouvez et réservez un médecin près de chez vous';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#2b73b3',
          backgroundImage: 'linear-gradient(135deg, #2b73b3 0%, #1b3d5e 100%)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 28 }}>
          <svg width="132" height="132" viewBox="0 0 512 512">
            <path
              d="M256 80c-70.7 0-128 57.3-128 128 0 96 112 216 123.4 228 2.5 2.6 6.7 2.6 9.2 0C272 424 384 304 384 208c0-70.7-57.3-128-128-128Z"
              fill="#ffffff"
            />
            <path d="M232 112h48v64h64v48h-64v64h-48v-64h-64v-48h64v-64Z" fill="#34b3a0" />
          </svg>
          <div style={{ fontSize: 116, fontWeight: 700, color: '#ffffff', letterSpacing: -3 }}>
            Snaptle
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            marginTop: 34,
            fontSize: 40,
            color: '#cfe2f3',
            textAlign: 'center',
            maxWidth: 900,
          }}
        >
          Trouvez et réservez un médecin près de chez vous
        </div>
      </div>
    ),
    { ...size },
  );
}
