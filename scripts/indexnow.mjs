// Tells Bing (and the other IndexNow search engines: Yandex, Seznam,
// Naver) which pages changed, so they recrawl them within minutes instead
// of whenever they next visit. ChatGPT search and Copilot draw on Bing's
// index, so this is how changes reach them sooner.
//
// Run it after a production deploy is live:
//   npm run indexnow            pages whose `updated` date is in the last 7 days
//   npm run indexnow -- --all   every page in the sitemap
//
// It reads the live sitemap, so it only sends pages that are really online.
import { SITE_URL } from "../src/site.js";

// Public by design: the same value is served at /<KEY>.txt to prove the
// site is ours. If you change it, rename public/<KEY>.txt to match.
const KEY = "f145a64ec9f6b82e017980b0b63d0d40";
const KEY_LOCATION = `${SITE_URL}/${KEY}.txt`;
const DAYS = 7;

const fail = (message) => {
  console.error(message);
  process.exit(1);
};

const keyRes = await fetch(KEY_LOCATION);
if (!keyRes.ok || (await keyRes.text()).trim() !== KEY) {
  fail(`The key file isn't live at ${KEY_LOCATION}. Deploy first, then run this again.`);
}

const sitemapRes = await fetch(`${SITE_URL}/sitemap.xml`);
if (!sitemapRes.ok) fail(`Couldn't read ${SITE_URL}/sitemap.xml (${sitemapRes.status}).`);
const entries = [
  ...(await sitemapRes.text()).matchAll(/<loc>(.+?)<\/loc><lastmod>(.+?)<\/lastmod>/g),
].map(([, loc, lastmod]) => ({ loc, lastmod }));

const all = process.argv.includes("--all");
const since = new Date(Date.now() - DAYS * 864e5).toISOString().slice(0, 10);
const urlList = entries.filter((e) => all || e.lastmod >= since).map((e) => e.loc);

if (!urlList.length) {
  console.log(`No page has an "updated" date in the last ${DAYS} days. Use --all to send every page.`);
  process.exit(0);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: new URL(SITE_URL).host,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

// 200: received. 202: received, key check still pending. Anything else failed.
if (!res.ok) fail(`IndexNow refused the request: ${res.status} ${await res.text()}`);
console.log(`IndexNow accepted ${urlList.length} URL(s) (${res.status}):`);
for (const u of urlList) console.log(`  ${u}`);
