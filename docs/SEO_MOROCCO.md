# Ranking first in Morocco

Written 2026-08-07, against the live site. Every number below was measured, not
estimated; re-measure before trusting them later.

## The position, honestly

**DabaDoc launched in September 2013.** Thirteen years of links, brand searches
and behavioural signals in exactly this niche, plus regional expansion into
Algeria and Tunisia. `rdv-medecin.ma` is the distant second.

**snaptle.com is 64 days old**, and its backlink profile is Snapchat-adjacent —
Reddit and Pinterest links about SFS and streaks, pointing at a domain that now
sells doctor appointments. Not neutral: zero topical authority transfers, and
the existing link graph says "social app".

Nobody outranks a 13-year incumbent head-on for `médecin casablanca` inside a
year. Any plan that opens with that keyword is a plan to lose slowly. What
follows is a plan to win the queries DabaDoc is bad at, while making sure the
site is *allowed* to rank at all — which is not currently guaranteed.

## The thing that will sink this before any keyword matters

The sitemap has **9,419 URLs**:

| type | count |
|---|---|
| `/dr/[slug]` doctor pages | 9,046 |
| `/[city]/[specialty]` | 294 |
| `/[city]` | 41 |
| `/blog/[slug]` | 38 |

Two doctor pages were diffed token by token. Of ~460 tokens, **414 are
identical** — roughly 90% boilerplate. What actually differs is the practice
name, street, phone, city and specialty. No bio, no prose, no reviews.

Most of these are unclaimed profiles built from public professional
information, and **none of them carry a `robots` meta tag**, so all 9,046 are
fully indexable today.

Google's scaled content abuse policy names this pattern directly: *large
batches of URLs with only token swaps (city names), identical structure,
minimal main content and boilerplate descriptions.* The documented outcome is
demotion or mass deindexing — **at site level**, which would take the blog down
with it. On a two-month-old domain with no authority to spend, this is the
single largest risk on the board.

### The fix costs nothing, and this is the important part

**Indexing and the QR brochure are unrelated.** A `noindex` page still loads
perfectly for a human who scans a code. Field sales hands a doctor a brochure,
they scan it, they see their page — none of that requires Google to have the
page in its index.

So: `noindex, follow` every doctor page that has not earned indexing, and let
it in only when it clears a bar:

- claimed by the doctor, **or**
- has a bio, **or**
- has opening hours plus at least one published review

`follow` keeps the link equity flowing to the city pages. The page stays live,
stays linkable, stays the QR target. Sales loses nothing.

Expect this to drop indexable URLs from ~9,400 to a few hundred. That is the
right direction. A few hundred pages that deserve to rank beat nine thousand
that dilute the domain and invite a site-level action.

## Where the wins actually are

### 1. The blog is the moat, not the directory

DabaDoc is a booking tool. It does not publish. You already have the thing
that is hard to copy: `MedicalWebPage` + `reviewedBy`, articles authored and
signed by named physicians each linked to their own `Physician` page, with
cited sources and VALIDATED / RECTIFIED / ENRICHED review verdicts.

Health is YMYL — Google holds it to a demonstrable-expertise bar that most
health content fails. Named, verifiable Moroccan doctors clear that bar in a
way a booking form never will. This is the only asset here the incumbent
cannot buy quickly.

**38 articles is not a content programme.** The target is 150–200 covering the
questions Moroccan patients actually type, each signed by a real doctor.

### 2. Long-tail before head terms

`dentiste casablanca` is a war. `dentiste maarif casablanca`,
`orthodontiste enfant rabat agdal`, `gynécologue qui parle darija fès` are not.
The `/[city]/[specialty]` pattern already exists — extend it to neighbourhoods,
which is where DabaDoc's coverage thins out.

Rule: only publish a city×specialty page when there are **≥3 doctors** to show.
`Aucun médecin pour le moment` is a thin page wearing a keyword costume, and at
294 pages those add up.

### 3. Arabic and Darija are unclaimed ground — but blocked

Morocco searches in French, Arabic **and** Darija. DabaDoc is weakest in
Arabic. This should be the easiest opening on the board.

It is currently impossible. Locale is cookie-based: every page has exactly one
URL, so Google can only ever index **one language version of it**. There is no
`/fr/` or `/ar/` path and no hreflang between site locales.

Fixing this means path-based locales plus hreflang — a real project, and the
difference between competing in one language and three. Note the doctor-page
URLs are printed on brochures, so `/dr/[slug]` must keep working unprefixed
forever; redirect, never move.

### 4. What the directory can win that the map pack cannot

For `dentiste casablanca` the local pack dominates, and that belongs to
individual practices with Google Business Profiles, not to a directory. Do not
spend effort there.

Directory-winnable intent looks like *"meilleur dentiste implant casablanca"*,
*"combien coûte une consultation gynécologue maroc"*, *"dentiste ouvert samedi
rabat"* — comparison, price and availability questions a single practice page
never answers well.

## Sequence

**Weeks 1–2 — stop the bleeding.** `noindex` unclaimed thin doctor pages. Make
the apex primary so the 9,419 sitemap URLs stop resolving through a 308. Serve
410s for the old Snaptle URLs and file the Search Console removals. Verify in
Search Console that indexed-URL count *falls*.

**Weeks 3–8 — earn the right to rank.** Path-based locales and hreflang. Prune
city×specialty pages below the 3-doctor threshold. Publish 2–3 physician-signed
articles a week, French first.

**Months 3–6 — compound.** Arabic and Darija articles once the locale work
lands. Local links: Moroccan medical associations, university hospitals, health
press — a handful of relevant `.ma` links outweigh a hundred generic ones and
begin overwriting the Snapchat-era profile. Turn claimed doctor pages back on
as they gain real content.

**Months 6–12 — head terms.** Only now do city+specialty head queries become
realistic, and only in categories with genuine doctor density.

## Measuring it

Watch, in this order: indexed URLs in Search Console (should fall, then rise
with quality), impressions on long-tail city+specialty queries, then clicks,
then bookings. Ignore rank for head terms in the first six months — it will be
flat and it will tempt you into bad decisions.

Two things that would mean the plan is failing: indexed count staying near
9,000 after the noindex ships (a crawl problem), or impressions rising while
bookings stay flat (traffic with no intent, usually blog readers outside
Morocco — segment by country before reacting).

## What this plan refuses to do

No buying links, no spun city pages, no AI-written medical content shipped
without a doctor's name on it. In YMYL those are not shortcuts, they are the
mechanism by which a domain becomes unrankable. The domain is already starting
from a compromised link profile; it does not get a second reset.
