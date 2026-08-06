#!/usr/bin/env node
/**
 * Generate a Pinterest pin per published article, plus the worksheet used to
 * schedule them.
 *
 *   SEHATY_API_URL=https://… node scripts/gen-pinterest-pins.mjs
 *   … --locale fr --out marketing/pinterest
 *
 * **Latin-script locales only, deliberately.** ImageMagick's PANGO delegate is
 * unavailable on this machine (`magick -list format` shows it with no rw
 * flags), and without Pango there is no bidi or Arabic shaping — `caption:`
 * renders Arabic as disconnected letters in the wrong order. A broken pin is
 * worse than no pin, so `ar`/`ary` are skipped rather than mangled. If Pinterest
 * ever justifies Arabic, install Pango and revisit; the audience there is thin
 * enough that it has not.
 *
 * Pins carry no photograph because the articles have none — `images[]` rows
 * exist but every `url` is null. These are typographic, which is also what a
 * medical pin should be: no stock model pretending to be a patient.
 */

import { execFileSync } from 'node:child_process';
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const API = (process.env.SEHATY_API_URL || '').replace(/\/$/, '');
const SITE = (process.env.SITE_URL || 'https://snaptle.com').replace(/\/$/, '');
const args = process.argv.slice(2);
const arg = (name, fallback) => {
  const i = args.indexOf(`--${name}`);
  return i >= 0 && args[i + 1] ? args[i + 1] : fallback;
};
const LOCALE = arg('locale', 'fr');
const OUT = arg('out', 'marketing/pinterest');
const FONT = process.env.PIN_FONT || '/System/Library/Fonts/Avenir Next.ttc';

const BLUE = '#2b73b3';
const NAVY = '#1b3d5e';
const TEAL = '#34b3a0';

/**
 * Specialty → board. Boards are patient-language, not clinical: someone pins
 * "Cœur et tension", nobody pins "cardiology".
 */
const BOARDS = {
  generalist: ['Santé au quotidien', '#santé #bienêtre #prévention #médecin'],
  gynecology: ['Santé de la femme', '#santéfemme #gynécologie #prévention'],
  cardiology: ['Cœur et tension', '#cœur #tensionartérielle #cardiologie #santé'],
  dermatology: ['Peau et cheveux', '#peau #dermatologie #soindelapeau'],
  otolaryngology: ['ORL : gorge, nez, oreilles', '#orl #gorge #santé'],
};
const FALLBACK_BOARD = ['Santé au quotidien', '#santé #prévention'];

const die = (m) => {
  console.error(`✗ ${m}`);
  process.exit(1);
};

/** Pinterest truncates hard: 100 chars of title, 500 of description. */
const clamp = (s, n) => {
  const t = (s || '').replace(/\s+/g, ' ').trim();
  if (t.length <= n) return t;
  return `${t.slice(0, n - 1).replace(/[\s,;:]+\S*$/, '')}…`;
};

/** RFC 4180 — a summary containing a comma must not shift every later column. */
const csvCell = (v) => {
  const s = String(v ?? '');
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
};

const TITLE_Y = 360;

function renderPin(article, board, outDir) {
  const file = join(outDir, 'pins', `${article.slug}.png`);
  const title = caption(clamp(article.title, 95), 760, NAVY, 62, outDir, 'title');
  const summary = caption(clamp(article.summary, 190), 760, '#475569', 32, outDir, 'summary');

  // Titles here run one line ("Le surpoids") to four ("… quels signes doivent
  // inquiéter ?"). A fixed summary offset leaves a canyon under the short ones,
  // so measure what was actually rendered and sit beneath it.
  const summaryY = TITLE_Y + title.height + 56;

  execFileSync('magick', [
    '-size', '1000x1500', `gradient:${BLUE}-${NAVY}`,
    // White card, inset — the article is the subject, the brand is the frame.
    '-fill', 'white', '-draw', 'roundrectangle 60,300 940,1200 28,28',
    '-font', FONT, '-fill', 'white', '-gravity', 'North',
    '-pointsize', '34', '-annotate', '+0+120', 'SNAPTLE',
    '-pointsize', '22', '-annotate', '+0+178', 'SANTÉ · MAROC',
    // Teal rule under the wordmark, echoing the cross in the logo.
    '-fill', TEAL, '-draw', 'roundrectangle 430,232 570,240 4,4',
    title.path, '-gravity', 'North', '-geometry', `+0+${TITLE_Y}`, '-composite',
    summary.path, '-gravity', 'North', '-geometry', `+0+${summaryY}`, '-composite',
    '-font', FONT, '-fill', 'white', '-gravity', 'South',
    '-pointsize', '30', '-annotate', '+0+90', `${SITE.replace(/^https?:\/\//, '')}/blog`,
    '-pointsize', '24', '-annotate', '+0+45', board,
    file,
  ]);
  return file;
}

/**
 * Wrapped text, rendered to its natural height so the caller can stack blocks.
 *
 * `caption:` wraps to the box where a plain -annotate would run off the edge,
 * but it also expands `%` as a format escape — a summary mentioning "30%" makes
 * it warn and drop the token. Doubling the sign is how you get a literal one.
 */
function caption(text, w, colour, size, outDir, tag) {
  const path = join(outDir, `.${tag}.png`);
  execFileSync('magick', [
    '-background', 'none', '-fill', colour, '-font', FONT,
    '-pointsize', String(size), '-size', `${w}x`,
    `caption:${text.replace(/%/g, '%%')}`, path,
  ]);
  const height = Number(execFileSync('magick', ['identify', '-format', '%h', path]).toString().trim());
  return { path, height };
}

async function main() {
  if (!API) die('SEHATY_API_URL is not set.');
  mkdirSync(join(OUT, 'pins'), { recursive: true });

  const res = await fetch(`${API}/api/v1/articles?limit=200`);
  if (!res.ok) die(`articles: HTTP ${res.status}`);
  const all = await res.json();

  const skipped = all.filter((a) => a.locale !== LOCALE);
  const articles = all.filter((a) => a.locale === LOCALE && a.status === 'PUBLISHED');
  if (!articles.length) die(`no PUBLISHED articles in locale "${LOCALE}"`);

  const rows = [];
  for (const a of articles) {
    const [board, tags] = BOARDS[a.specialty_slug] ?? FALLBACK_BOARD;
    const url = `${SITE}/blog/${a.slug}?utm_source=pinterest&utm_medium=social&utm_campaign=blog-pins`;
    const file = renderPin(a, board, OUT);

    rows.push({
      slug: a.slug,
      board,
      pin_title: clamp(a.title, 100),
      description: clamp(`${a.summary || a.title} Lire l'article complet → ${tags}`, 500),
      link: url,
      image: file,
      alt_text: clamp(`${a.title} — Snaptle Santé`, 500),
      // Blank means unscheduled; fill it in and the sheet becomes the calendar.
      publish_date: '',
      byline: a.author_name || '',
      published_at: a.published_at || '',
    });
    console.log(`  ✓ ${file}`);
  }

  const cols = Object.keys(rows[0]);
  const csv = [cols.join(','), ...rows.map((r) => cols.map((c) => csvCell(r[c])).join(','))].join('\r\n');
  const sheet = join(OUT, `pins-${LOCALE}.csv`);
  // BOM: without it Excel reads the file as legacy codepage and every French
  // accent arrives as mojibake — which is most of these titles.
  writeFileSync(sheet, `﻿${csv}`, 'utf8');

  console.log(`\n${rows.length} pins → ${join(OUT, 'pins')}`);
  console.log(`worksheet → ${sheet}`);
  if (skipped.length) {
    const by = skipped.reduce((m, a) => ({ ...m, [a.locale]: (m[a.locale] || 0) + 1 }), {});
    console.log(`skipped non-${LOCALE}: ${JSON.stringify(by)} (see the header note on Arabic shaping)`);
  }
  const unsigned = rows.filter((r) => !r.byline).length;
  if (unsigned) {
    console.log(`\n⚠ ${unsigned}/${rows.length} of these articles have no author.`);
    console.log('  Anonymous health content is the thing YMYL ranking punishes hardest.');
  }
}

main().catch((e) => die(e.message));
