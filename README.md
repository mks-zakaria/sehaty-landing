# sehaty-landing

Public, SEO-indexed marketing site for **Sehaty** — the front door for patients.

This is **Phase 0** scaffolding: it serves the marketing home page and
per-doctor public landing pages (the target of the QR code on the founder's
sales brochure). Doctor data is currently **mocked** — no live API is required
to build or run.

## Stack

- [Next.js 15](https://nextjs.org) (App Router) — server-rendered / statically
  generated for SEO
- React 19 + TypeScript
- Tailwind CSS (brand palette: soft-blue `#2b73b3`, deep `#1b3d5e`,
  mint `#2fae9b`)

## Routes

| Route            | Rendering              | Description                          |
| ---------------- | ---------------------- | ------------------------------------ |
| `/`              | Static                 | Marketing home + hero + CTA          |
| `/dr/[slug]`     | SSG + on-demand (ISR)  | Per-doctor public landing page (SEO) |

Known doctor slugs are pre-rendered at build time via `generateStaticParams`;
unknown slugs render on demand (`dynamicParams = true`).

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
| `NEXT_PUBLIC_APP_URL`  | `https://app.sehaty.ma`   | Booking app (where CTAs point)   |
| `NEXT_PUBLIC_API_URL`  | `https://api.sehaty.ma`   | Public API (doctor data source)  |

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
