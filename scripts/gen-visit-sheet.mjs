#!/usr/bin/env node
/**
 * Turn the import CSV into a field-visit sheet, ordered for walking.
 *
 *   node scripts/gen-visit-sheet.mjs \
 *     marketing/data/import-beni-mellal-khenifra.csv \
 *     marketing/data/visits-beni-mellal-khenifra.csv
 *
 * Practices are grouped by city and then ordered nearest-to-next from the
 * densest point in that city, so the sheet is walked in roughly the order the
 * streets allow rather than alphabetically. Greedy nearest-neighbour, not an
 * optimal tour — the difference does not survive contact with one-way streets,
 * and a rep re-orders on the ground anyway.
 *
 * The `page_url` column is *predicted* from the importer's own slug rule
 * (`doctor_slug` = ascii-folded name + city). Run `--verify` after importing to
 * replace the guess with a checked URL: `_unique_slug` appends a suffix when two
 * practices collide, and a QR pointing at a 404 is worse than no QR.
 */

import { readFileSync, writeFileSync } from 'node:fs';

const [inFile, outFile, ...rest] = process.argv.slice(2);
const VERIFY = rest.includes('--verify');
const SITE = (process.env.SITE_URL || 'https://snaptle.com').replace(/\/$/, '');
if (!inFile || !outFile) {
  console.error('usage: gen-visit-sheet.mjs <import.csv> <visits.csv> [--verify]');
  process.exit(1);
}

/** Mirrors `place_slug` in sehaty-core: ascii-fold, lowercase, hyphenate. */
const slugify = (s) =>
  (s || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

const parseCsv = (text) => {
  const rows = [];
  let row = [], field = '', quoted = false;
  const src = text.replace(/^﻿/, '');
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"') { if (src[i + 1] === '"') { field += '"'; i++; } else quoted = false; }
      else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\r') { /* CRLF */ }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
};

const cell = (v) => {
  const s = String(v ?? '').trim();
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/** Equirectangular is plenty: these are walking distances inside one city. */
function dist(a, b) {
  const dx = (a.lng - b.lng) * Math.cos(((a.lat + b.lat) / 2) * (Math.PI / 180));
  const dy = a.lat - b.lat;
  return Math.hypot(dx, dy);
}

/**
 * Start from the practice with the most neighbours nearby rather than an
 * arbitrary one: that is the town centre, where a rep parks.
 */
function route(items) {
  const located = items.filter((i) => Number.isFinite(i.lat) && Number.isFinite(i.lng));
  const unlocated = items.filter((i) => !Number.isFinite(i.lat) || !Number.isFinite(i.lng));
  if (located.length < 2) return [...located, ...unlocated];

  let start = located[0];
  let best = -1;
  for (const a of located) {
    const near = located.filter((b) => a !== b && dist(a, b) < 0.01).length;
    if (near > best) { best = near; start = a; }
  }

  const ordered = [start];
  const left = new Set(located.filter((i) => i !== start));
  while (left.size) {
    const from = ordered[ordered.length - 1];
    let next = null, nd = Infinity;
    for (const c of left) {
      const d = dist(from, c);
      if (d < nd) { nd = d; next = c; }
    }
    ordered.push(next);
    left.delete(next);
  }
  // Address-only rows go last: they cost a lookup before the rep can walk there.
  return [...ordered, ...unlocated];
}

const rows = parseCsv(readFileSync(inFile, 'utf8'));
const header = rows.shift().map((h) => h.trim());
const at = (r, n) => (r[header.indexOf(n)] ?? '').trim();

const items = rows
  .filter((r) => r.length > 1 && at(r, 'full_name'))
  .map((r) => {
    const name = at(r, 'full_name');
    const city = at(r, 'city');
    return {
      name,
      specialty: at(r, 'specialty'),
      city,
      address: at(r, 'address'),
      phone: at(r, 'phone_fixe') || at(r, 'phone_mobile'),
      lat: Number(at(r, 'lat')),
      lng: Number(at(r, 'lng')),
      slug: [slugify(name), slugify(city)].filter(Boolean).join('-'),
    };
  });

const byCity = items.reduce((m, i) => ({ ...m, [i.city]: [...(m[i.city] ?? []), i] }), {});
// Biggest city first — that is the day that justifies the trip.
const cities = Object.keys(byCity).sort((a, b) => byCity[b].length - byCity[a].length);

const out = [];
for (const city of cities) {
  route(byCity[city]).forEach((i, n) => {
    out.push({
      order: n + 1,
      city: i.city,
      practice: i.name,
      specialty: i.specialty,
      address: i.address,
      phone: i.phone,
      page_url: `${SITE}/dr/${i.slug}`,
      maps: Number.isFinite(i.lat) ? `https://www.google.com/maps?q=${i.lat},${i.lng}` : '',
      // Filled in on the visit. Left empty on purpose — a pre-filled sheet
      // gets trusted, and none of this has been checked against reality.
      visited_on: '',
      outcome: '',
      contact_name: '',
      notes: '',
    });
  });
}

if (VERIFY) {
  let ok = 0;
  for (const r of out) {
    const res = await fetch(r.page_url, { method: 'HEAD' }).catch(() => null);
    if (res?.ok) ok++;
    else r.notes = 'page not found — re-check slug';
  }
  console.log(`verified ${ok}/${out.length} pages resolve`);
}

const cols = Object.keys(out[0] ?? {});
writeFileSync(
  outFile,
  '﻿' + [cols.join(','), ...out.map((o) => cols.map((c) => cell(o[c])).join(','))].join('\r\n') + '\r\n',
  'utf8',
);

console.log(`${out.length} visits → ${outFile}`);
for (const c of cities) console.log(`  ${c}: ${byCity[c].length}`);
const noPhone = out.filter((o) => !o.phone).length;
if (noPhone) console.log(`\n${noPhone} have no phone — walk-in only, put them mid-route.`);
