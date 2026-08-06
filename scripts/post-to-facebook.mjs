#!/usr/bin/env node
/**
 * Post a published article to the Snaptle Facebook Page.
 *
 * Meta has no static API key. What you hold is an OAuth access token, and the
 * one the Graph API Explorer hands you expires in about an hour — fine for
 * `--check`, useless for anything scheduled. For automation create a System
 * User in Business Manager, assign it the Page, and generate a token there;
 * those do not expire.
 *
 * **Nothing publishes without `--publish`.** A post to a real Page is public
 * the instant it lands and cannot be un-seen by whoever already scrolled past
 * it, so the default is a dry run that prints exactly what would be sent.
 *
 *   node scripts/post-to-facebook.mjs --check
 *   node scripts/post-to-facebook.mjs --latest
 *   node scripts/post-to-facebook.mjs my-article-slug
 *   node scripts/post-to-facebook.mjs my-article-slug --publish
 *
 * Environment:
 *   FB_PAGE_ID         numeric Page id (--check prints it)
 *   FB_PAGE_TOKEN      Page access token
 *   FB_GRAPH_VERSION   default v21.0; set to whatever your App dashboard shows
 *   SEHATY_API_URL     article source, e.g. https://api.snaptle.com
 *   SITE_URL           default https://snaptle.com
 */

const GRAPH_VERSION = process.env.FB_GRAPH_VERSION || 'v21.0';
const GRAPH = `https://graph.facebook.com/${GRAPH_VERSION}`;
const API_URL = (process.env.SEHATY_API_URL || '').replace(/\/$/, '');
const SITE_URL = (process.env.SITE_URL || 'https://snaptle.com').replace(/\/$/, '');
const PAGE_ID = process.env.FB_PAGE_ID;
const TOKEN = process.env.FB_PAGE_TOKEN;

function die(message) {
  console.error(`✗ ${message}`);
  process.exit(1);
}

/**
 * Graph reports failures as HTTP 200 with an `error` object about as often as
 * it uses a status code, so both paths have to be checked or a failed post
 * reads as a successful one.
 */
async function graph(path, { method = 'GET', body } = {}) {
  if (!TOKEN) die('FB_PAGE_TOKEN is not set.');
  const url = new URL(`${GRAPH}${path}`);
  const init = { method, headers: { Authorization: `Bearer ${TOKEN}` } };
  if (body) {
    init.body = new URLSearchParams(body);
    init.headers['Content-Type'] = 'application/x-www-form-urlencoded';
  }
  const res = await fetch(url, init);
  const json = await res.json().catch(() => ({}));
  if (json.error) {
    const e = json.error;
    die(`Graph ${e.code}/${e.error_subcode ?? '-'}: ${e.message}`);
  }
  if (!res.ok) die(`Graph HTTP ${res.status}`);
  return json;
}

/** Confirm the token works and say which Page it actually controls. */
async function check() {
  const me = await graph('/me?fields=id,name');
  console.log(`✓ token valid — ${me.name} (id ${me.id})`);

  const perms = await graph('/me/permissions').catch(() => null);
  if (perms?.data?.length) {
    const granted = perms.data.filter((p) => p.status === 'granted').map((p) => p.permission);
    console.log(`  granted: ${granted.join(', ') || '(none)'}`);
    for (const needed of ['pages_manage_posts', 'pages_read_engagement']) {
      if (!granted.includes(needed)) console.log(`  ⚠ missing ${needed} — publishing will fail`);
    }
  }
  if (PAGE_ID && me.id !== PAGE_ID) {
    console.log(`  note: FB_PAGE_ID is ${PAGE_ID}, token identifies as ${me.id}`);
    console.log('  a *user* token here means posts would go to a profile, not the Page');
  }
}

async function fetchArticles() {
  if (!API_URL) die('SEHATY_API_URL is not set.');
  const res = await fetch(`${API_URL}/api/v1/articles?limit=50`);
  if (!res.ok) die(`articles list: HTTP ${res.status}`);
  const list = await res.json();
  if (!Array.isArray(list)) die('articles list: expected an array');
  return list;
}

/**
 * The caption.
 *
 * Title, then the article's own summary, then a bare link. No hook line the
 * article does not earn and no "read more!!" — this is health writing, and the
 * post has to sound like the people who signed it. The physician's name is the
 * strongest thing available, so it goes in when there is one.
 */
function caption(article) {
  const url = `${SITE_URL}/blog/${article.slug}`;
  const lines = [article.title];
  if (article.summary) lines.push('', article.summary.trim());
  if (article.author_name) lines.push('', `Par ${article.author_name}`);
  lines.push('', url);
  return { message: lines.join('\n'), url };
}

async function main() {
  const args = process.argv.slice(2);
  const publish = args.includes('--publish');

  if (args.includes('--check')) return check();

  const articles = (await fetchArticles()).filter((a) => a.status === 'PUBLISHED' || !a.status);
  if (!articles.length) die('no published articles found');

  const slug = args.find((a) => !a.startsWith('--'));
  const article = args.includes('--latest')
    ? articles[0]
    : articles.find((a) => a.slug === slug);

  if (!article) {
    die(slug ? `no published article with slug "${slug}"` : 'pass a slug or --latest');
  }

  const { message, url } = caption(article);
  console.log(`─ page   ${PAGE_ID ?? '(FB_PAGE_ID unset)'}`);
  console.log(`─ link   ${url}`);
  console.log(`─ message\n${message}\n`);

  if (!publish) {
    console.log('Dry run. Nothing was posted. Re-run with --publish to send it.');
    return;
  }
  if (!PAGE_ID) die('FB_PAGE_ID is not set.');

  const result = await graph(`/${PAGE_ID}/feed`, { method: 'POST', body: { message, link: url } });
  console.log(`✓ posted — https://facebook.com/${result.id}`);
}

main().catch((error) => die(error.message));
