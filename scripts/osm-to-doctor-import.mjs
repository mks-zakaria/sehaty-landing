#!/usr/bin/env node
/**
 * Turn the OpenStreetMap extract into a CSV `sehaty-api/scripts/import_doctors.py`
 * will accept.
 *
 *   node scripts/osm-to-doctor-import.mjs \
 *     marketing/data/beni-mellal-khenifra-doctors.csv \
 *     marketing/data/import-beni-mellal-khenifra.csv
 *
 * The importer is the safe end of this pipeline — idempotent, never republishes
 * a page whose owner asked for removal, never overwrites what a claimed doctor
 * typed, never awards the "Vérifié" badge. This script's only job is to not
 * hand it anything false.
 *
 * Three ways a row is dropped rather than guessed at:
 *
 * **No name.** There is no page to build. OSM has nine of these.
 *
 * **Hospitals and laboratories.** They are real, but the page an import
 * produces carries a "vous êtes ce médecin ?" banner and a claim link, which is
 * meaningless on a provincial hospital and misleading on a lab.
 *
 * **A specialty the database does not have.** The live `specialties` table
 * holds ten slugs; OSM offers gastroenterologists, neurologists, radiologists,
 * a pulmonologist and an orthophonist among others. Filing a gastroenterologist
 * under `generalist` to make the row fit would put a wrong specialty on a named
 * professional's public listing, and patients searching their actual specialty
 * would never find them. They are reported instead, so the gap is visible when
 * someone decides whether to add those slugs.
 *
 * Opening hours are deliberately dropped. OSM's `opening_hours` grammar is not
 * the importer's compact weekday form, only 5% of rows carry it, and one is
 * syntactically invalid. Wrong opening times on a real practice cost a patient a
 * wasted journey; absent ones cost nothing.
 */

import { readFileSync, writeFileSync } from 'node:fs';

const [inFile, outFile] = process.argv.slice(2);
if (!inFile || !outFile) {
  console.error('usage: osm-to-doctor-import.mjs <osm.csv> <import.csv>');
  process.exit(1);
}

/** Slugs that exist in the live `specialties` table. Nothing else may be emitted. */
const SPECIALTIES = new Set([
  'cardiology', 'dentistry', 'dermatology', 'otolaryngology', 'generalist',
  'gynecology', 'ophthalmology', 'orthopedics', 'pediatrics', 'psychiatry',
]);

/**
 * OSM's speciality field is free-text French with typos ("churirgie générale",
 * "PHOMATOLOGUE", "gastro-entrologie"), so match on stems rather than words.
 * Order matters: neuro-psychiatre must reach psychiatry before any neuro rule.
 */
const RULES = [
  [/dentaire|dentiste|dentist/i, 'dentistry'],
  [/ophtalmo|ophthalm|yeux|oeil|orthoptiste/i, 'ophthalmology'],
  [/oto.?rhino|laryngo|\borl\b/i, 'otolaryngology'],
  [/gyn[eé]col|obst[eé]tri|obst[eé]ri/i, 'gynecology'],
  [/p[eé]diatr/i, 'pediatrics'],
  [/cardio/i, 'cardiology'],
  [/dermato/i, 'dermatology'],
  [/orthop[eé]d|traumatolog/i, 'orthopedics'],
  [/psychiatr/i, 'psychiatry'],
  [/g[eé]n[eé]ral|generl|\bgeneral\b|docteur/i, 'generalist'],
];

/**
 * Names that are a category, not a practice.
 *
 * OSM lets a mapper tag `name=dentiste`, and roughly a fifth of these rows do.
 * Imported as-is that publishes a listing whose title is "dentiste", which
 * tells a patient nothing and makes the directory look auto-generated — which,
 * at that point, it would be.
 */
const GENERIC_NAME =
  /^(le |la |l')?(dentiste|dentist|cabinet(\s+(m[ée]dical|dentaire))?|clinique|centre(\s+de\s+sant[ée])?|pharmacie|h[oô]pital|m[ée]decin(\s+g[ée]n[ée]ral\w*)?|docteur|dr\.?|dispensaire|infirmerie|cabinet\s+de\s+group)$/i;

/**
 * A dental *laboratory* makes prostheses to a dentist's order. It takes no
 * patients and cannot be booked, so it is not a directory listing however
 * closely its tags resemble one.
 */
const NOT_CLINICAL = /laboratoire|laborator|proth[èe]s/i;

/** RFC 4180 — quoted fields may contain commas, newlines and doubled quotes. */
function parseCsv(text) {
  const rows = [];
  let row = [], field = '', quoted = false;
  const src = text.replace(/^﻿/, '');
  for (let i = 0; i < src.length; i++) {
    const c = src[i];
    if (quoted) {
      if (c === '"') {
        if (src[i + 1] === '"') { field += '"'; i++; } else quoted = false;
      } else field += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(field); field = ''; }
    else if (c === '\r') { /* CRLF */ }
    else if (c === '\n') { row.push(field); rows.push(row); row = []; field = ''; }
    else field += c;
  }
  if (field || row.length) { row.push(field); rows.push(row); }
  return rows;
}

const cell = (v) => {
  const s = String(v ?? '').trim();
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

/**
 * Moroccan mobiles begin 06 or 07, landlines 05. Rows pack two or three numbers
 * into one `;`-joined field, so split and file each by its own prefix rather
 * than by position.
 */
function phones(raw) {
  const parts = String(raw || '')
    .split(/[;,]/)
    .map((p) => p.replace(/[^\d+]/g, ''))
    .filter(Boolean);
  const norm = (p) => p.replace(/^\+212/, '0').replace(/^00212/, '0');
  const mobile = parts.map(norm).find((p) => /^0[67]/.test(p)) || '';
  const fixe = parts.map(norm).find((p) => /^0[5]/.test(p)) || '';
  // A number matching neither prefix is still a real number someone wrote down.
  const other = parts.map(norm).find((p) => p !== mobile && p !== fixe) || '';
  return { fixe: fixe || other, mobile };
}

const rows = parseCsv(readFileSync(inFile, 'utf8'));
const header = rows.shift().map((h) => h.trim());
const col = (r, name) => (r[header.indexOf(name)] ?? '').trim();

const out = [];
const dropped = { noName: [], genericName: [], notAPractice: [], noSpecialty: [] };

for (const r of rows) {
  if (!r.length || r.every((v) => !v)) continue;
  const name = col(r, 'name');
  const category = col(r, 'category');
  const speciality = col(r, 'speciality');

  if (!name) { dropped.noName.push(col(r, 'osm_id')); continue; }
  if (GENERIC_NAME.test(name.trim())) { dropped.genericName.push(name); continue; }
  if (category === 'hospital' || category === 'laboratory' || NOT_CLINICAL.test(name)) {
    dropped.notAPractice.push(`${name} (${category})`);
    continue;
  }

  // The name itself often carries the specialty when the tag does not
  // ("Cabinet Dentaire Al Amal"), so both are searched.
  const haystack = `${speciality} ${name}`;
  let slug = category === 'dentist' ? 'dentistry' : '';
  if (!slug) slug = (RULES.find(([re]) => re.test(haystack)) || [])[1] || '';
  // An `amenity=doctors` with nothing else said is a general practice, which is
  // what the tag means. A clinic asserting nothing is not.
  if (!slug && category === 'doctors' && !speciality) slug = 'generalist';

  if (!SPECIALTIES.has(slug)) {
    dropped.noSpecialty.push(`${name} — "${speciality || category}"`);
    continue;
  }

  const { fixe, mobile } = phones(col(r, 'phone'));
  out.push({
    full_name: name,
    specialty: slug,
    city: col(r, 'city'),
    district: '',
    address: col(r, 'street'),
    phone_fixe: fixe,
    phone_mobile: mobile,
    whatsapp: '',
    lat: col(r, 'lat'),
    lng: col(r, 'lon'),
    license_no: '',
    consultation_fee: '',
    languages: '',
    insurances: '',
    hours: '',
  });
}

const cols = Object.keys(out[0] ?? {});
writeFileSync(
  outFile,
  [cols.join(','), ...out.map((o) => cols.map((c) => cell(o[c])).join(','))].join('\r\n') + '\r\n',
  'utf8',
);

const byCity = out.reduce((m, o) => ({ ...m, [o.city]: (m[o.city] || 0) + 1 }), {});
const bySpec = out.reduce((m, o) => ({ ...m, [o.specialty]: (m[o.specialty] || 0) + 1 }), {});
const withPhone = out.filter((o) => o.phone_fixe || o.phone_mobile).length;

console.log(`${out.length} rows → ${outFile}`);
console.log(`  with a phone: ${withPhone}/${out.length}`);
console.log(`  by specialty: ${JSON.stringify(bySpec)}`);
console.log(`  by city: ${JSON.stringify(byCity)}`);
const total = Object.values(dropped).reduce((n, d) => n + d.length, 0);
console.log(`\ndropped ${total}:`);
console.log(`  no name (no page to build): ${dropped.noName.length}`);
console.log(`  name is a category, not a practice: ${dropped.genericName.length}`);
console.log(`  not a practice (hospital/lab): ${dropped.notAPractice.length}`);
console.log(`  specialty not in the database: ${dropped.noSpecialty.length}`);
for (const d of dropped.noSpecialty) console.log(`      ${d}`);
