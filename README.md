# sehaty-landing

Public, SEO-indexed marketing site for **Sehaty** — the front door for patients.

It serves the marketing home page and per-doctor public landing pages (the
target of the QR code on the founder's sales brochure). Doctor data comes from
the Sehaty API (`NEXT_PUBLIC_API_URL`); a build never fails on an unreachable
API, since a failed fetch renders `notFound()` rather than throwing.

To work on the pages with **no API, database or Docker running**, use demo mode:

```bash
npm run dev:demo    # SEHATY_FIXTURES=1 next dev
```

That serves the four offline doctors in `lib/fixtures.ts` — deliberately uneven,
so every rendering branch is covered by at least one of them:

| Slug                | Exercises                                              |
| ------------------- | ------------------------------------------------------ |
| `dr-amina-bennani`  | everything filled in — the page to demo to a doctor     |
| `dr-youssef-tazi`   | no WhatsApp line (falls back to the mobile), mornings   |
| `dr-salma-alaoui`   | landline only, no hours, no insurers, no bio, no rating |
| `dr-hamza-idrissi`  | no landline, open on Sunday, tiers payant               |

Fixtures are opt-in via `SEHATY_FIXTURES=1` **and** hard-disabled when
`NODE_ENV=production` — serving invented doctors from the real site would be far
worse than a page that fails to load.

## Stack

- [Next.js 15](https://nextjs.org) (App Router) — server-rendered / statically
  generated for SEO
- React 19 + TypeScript
- Tailwind CSS (brand palette: soft-blue `#2b73b3`, deep `#1b3d5e`,
  mint `#2fae9b`)

## Routes

| Route            | Rendering              | Description                          |
| ---------------- | ---------------------- | ------------------------------------ |
| `/`              | Dynamic                | Marketing home + hero + CTA          |
| `/dr/[slug]`     | Dynamic (`force-dynamic`) | Per-doctor public landing page (SEO) |

Doctor pages currently render on every request. Moving them to `generateStaticParams`
+ ISR is tracked work — the live "open now" badge is already a client component
so it keeps telling the truth once these pages are cached at the edge.

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000
```

Try `/dr/dr-amina-benali`, `/dr/dr-youssef-el-idrissi`,
`/dr/dr-salma-tazi`.

## Scripts

| Script          | Purpose                     |
| --------------- | --------------------------- |
| `npm run dev`   | Start the dev server        |
| `npm run build` | Production build            |
| `npm run start` | Serve the production build  |
| `npm run lint`  | ESLint (next/core-web-vitals) |

## Environment

Copy `.env.example` to `.env.local` and adjust as needed:

| Variable               | Default                   | Purpose                          |
| ---------------------- | ------------------------- | -------------------------------- |
| `NEXT_PUBLIC_APP_URL`  | `https://app.snaptle.com` | Booking app (where CTAs point)   |
| `NEXT_PUBLIC_API_URL`  | `https://api.snaptle.com` | Public API (doctor data source)  |

## Posting to Facebook

`npm run post:fb` shares a published article on the Page.
**Nothing publishes without `--publish`** — the default is a dry run that prints
the exact caption that would be sent.

```bash
npm run post:fb -- --check                 # does the token work, and for which Page
npm run post:fb -- --latest                # dry run of the newest article
npm run post:fb -- my-slug --publish       # actually post
```

| Variable | Purpose |
| ---------------- | ------------------------------------------------ |
| `FB_PAGE_ID`     | Numeric Page id (`--check` prints it)            |
| `FB_PAGE_TOKEN`  | Page access token                                |
| `FB_GRAPH_VERSION` | Defaults to `v21.0`; match your App dashboard  |
| `SEHATY_API_URL` | Article source, e.g. `https://api.snaptle.com`   |
| `SITE_URL`       | Defaults to `https://snaptle.com`                |

### Getting the token

Meta issues no static API key. Create a **Business** app at
[developers.facebook.com/apps](https://developers.facebook.com/apps/) and grant
`pages_manage_posts`, `pages_read_engagement` and `pages_show_list` — on a Page
you administer these work immediately in Development mode, with no App Review.

The [Graph API Explorer](https://developers.facebook.com/tools/explorer/) hands
you a *user* token that dies in about an hour. That is enough for `--check` and
useless for anything scheduled, and a user token posts to a profile rather than
the Page — which is why `--check` warns when the token's id and `FB_PAGE_ID`
disagree.

`--exchange` turns it into something permanent, and needs **no business
verification** — only that you administer the Page:

```bash
FB_APP_ID=… FB_APP_SECRET=… FB_SHORT_TOKEN=<from the Explorer> \
  npm run post:fb -- --exchange
```

It prints `FB_PAGE_ID` and `FB_PAGE_TOKEN` for every Page you administer.

Two hops happen, and the second is the one people miss: the exchange yields a
long-lived *user* token, still only ~60 days, but the **Page** tokens read off
`/me/accounts` while holding it inherit no expiry at all. Stopping after hop one
is why so many integrations quietly die two months in. The command confirms this
per Page via `debug_token` rather than asserting it.

A System User token in
[Business settings](https://business.facebook.com/settings/system-users) is the
tidier answer for a team, but it requires a verified business — `--exchange`
gets you the same durability without that queue.

## Pinterest pins

One 1000x1500 pin per published article, plus the worksheet used to schedule
them.

```bash
SEHATY_API_URL=https://api.snaptle.com node scripts/gen-pinterest-pins.mjs
```

Writes `marketing/pinterest/pins/<slug>.png` and `marketing/pinterest/pins-fr.csv`
(`slug, board, pin_title, description, link, image, alt_text, publish_date,
byline, published_at`). `publish_date` is blank on purpose — fill it in and the
sheet becomes the calendar. Titles are clamped to Pinterest's 100 characters and
descriptions to 500, and links carry
`utm_source=pinterest&utm_medium=social&utm_campaign=blog-pins`.

The CSV is written with a UTF-8 BOM. Without it Excel reads the file as a legacy
codepage and every French accent arrives as mojibake, which is most of these
titles.

**Latin-script locales only.** ImageMagick's PANGO delegate is unavailable here,
and without Pango there is no Arabic shaping or bidi — `caption:` renders Arabic
as disconnected letters in the wrong order. `ar`/`ary` are skipped rather than
mangled; the script reports what it skipped.

**On the SEO value:** Pinterest outbound links are `nofollow`, so pins pass no
link equity. What they do is referral traffic, and pin images themselves rank in
Google Images — worth having, but it is a distribution channel, not a
link-building one.

## Mock API

Doctor data lives in [`lib/doctors.ts`](lib/doctors.ts). `getDoctor(slug)` is an
async stub returning static data; swap its body for a `fetch` against
`${NEXT_PUBLIC_API_URL}/public/doctors/${slug}` when the API is live.

## Docker

Multi-stage build using Next.js `standalone` output:

```bash
docker build -t sehaty-landing .
docker run -p 3000:3000 sehaty-landing
```

## CI

`.github/workflows/primary.yml` runs install → lint → build on push/PR to
`main`.
