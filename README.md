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
