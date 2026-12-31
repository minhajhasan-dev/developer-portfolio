// Turns the built single-page app into one real HTML file per page,
// plus 404.html, sitemap.xml, robots.txt and rss.xml. Runs after both Vite builds.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render, renderPostBody, getSeo, indexablePaths, posts, FEED_TITLE, SITE_URL, WHATSAPP_URL } = await import(
  pathToFileURL(path.join(root, "dist-ssr", "entry-server.js")).href
);

if (!template.includes("<!--app-head-->") || !template.includes('<div id="root"></div>')) {
  throw new Error("index.html is missing the <!--app-head--> marker or the empty #root");
}

const write = (file, html) => {
  const out = path.join(dist, file);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  fs.writeFileSync(out, html);
  console.log(`  ${file}`);
};

const page = ({ html, head }) =>
  template
    .replace("<!--app-head-->", head)
    .replace('<div id="root"></div>', `<div id="root">${html}</div>`);

console.log("Pre-rendering:");
for (const p of indexablePaths) {
  const result = await render(p);
  if (result.status !== 200) throw new Error(`${p} rendered with status ${result.status}`);
  write(p === "/" ? "index.html" : `${p.slice(1)}.html`, page(result));
}
write("404.html", page(await render("/404")));

// lastmod is the date each page's content last changed (see src/seo.js),
// not the build date: search engines ignore a lastmod that always moves.
const lastmod = (p) => {
  const { updated } = getSeo(p);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(updated || "")) {
    throw new Error(`${p} needs an "updated" date in YYYY-MM-DD form, got ${updated}`);
  }
  return updated;
};
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexablePaths
  .map((p) => `  <url><loc>${p === "/" ? `${SITE_URL}/` : SITE_URL + p}</loc><lastmod>${lastmod(p)}</lastmod></url>`)
  .join("\n")}
</urlset>
`;
write("sitemap.xml", sitemap);

write("robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`);

// llms.txt: a plain-text map of the site for AI assistants (llmstxt.org),
// built from the same titles and descriptions as the pages.
const link = (p) => {
  const { title, description } = getSeo(p);
  return `- [${title.split(" | ")[0]}](${p === "/" ? `${SITE_URL}/` : SITE_URL + p}): ${description}`;
};
const pagesIn = (prefix) => indexablePaths.filter((p) => p.startsWith(prefix));
write(
  "llms.txt",
  `# Minhajul Hasan

> ${getSeo("/").description}

Minhajul Hasan is a full-stack developer in Bangladesh. He builds websites for restaurants, cafés, bakeries, takeaways, bars and other small local businesses: menus, opening hours, WhatsApp or delivery-app ordering, two languages and local search. He also builds full-stack web apps with React, Node.js, Express, MongoDB or Ruby on Rails. He works remotely with clients in the UK, Europe, the US, Canada and Australia. His projects shown here are concepts, not client work: an online shop for a made-up coffee roastery with a test-mode checkout, a website for Gol & Glow Boutique, a real handmade hair accessory shop in Sandy Springs, Georgia, USA, which didn’t commission it, an AI assistant for a made-up dog salon that answers only from the owner’s information, a quote and invoice app for tradespeople, a website for a made-up guesthouse, a table booking app with a live floor plan, whose restaurants are made up, and two websites built as pitches to restaurants in Cyprus.

## Hire or contact

${["/services", "/about-me", "/resume"].map(link).join("\n")}
- [WhatsApp](${WHATSAPP_URL}): Message Minhajul directly.

## Projects

${[...pagesIn("/projects")].map(link).join("\n")}

## Writing

${pagesIn("/writing").map(link).join("\n")}
`
);

// RSS for the articles. Full text in content:encoded, so readers and dev.to's
// RSS import get the whole article, with each item's link as the original.
const xml = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const cdata = (s) => `<![CDATA[${String(s).replace(/]]>/g, "]]]]><![CDATA[>")}]]>`;
const items = [...posts]
  .sort((a, b) => b.published.localeCompare(a.published))
  .map((p) => {
    const link = `${SITE_URL}/writing/${p.slug}`;
    return `    <item>
      <title>${xml(p.title)}</title>
      <link>${link}</link>
      <guid isPermaLink="true">${link}</guid>
      <pubDate>${new Date(`${p.published}T00:00:00Z`).toUTCString()}</pubDate>
      <description>${xml(p.description)}</description>
      <content:encoded>${cdata(`<p>${xml(p.description)}</p>${renderPostBody(p.slug)}`)}</content:encoded>
    </item>`;
  })
  .join("\n");
write(
  "rss.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:content="http://purl.org/rss/1.0/modules/content/">
  <channel>
    <title>${xml(FEED_TITLE)}</title>
    <link>${SITE_URL}/writing</link>
    <description>How Minhajul Hasan builds websites for restaurants and small businesses.</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`
);
