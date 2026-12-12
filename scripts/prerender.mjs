// Turns the built single-page app into one real HTML file per page,
// plus 404.html and sitemap.xml. Runs after both Vite builds.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const template = fs.readFileSync(path.join(dist, "index.html"), "utf8");
const { render, indexablePaths, SITE_URL } = await import(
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

const today = new Date().toISOString().slice(0, 10);
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexablePaths
  .map((p) => `  <url><loc>${p === "/" ? `${SITE_URL}/` : SITE_URL + p}</loc><lastmod>${today}</lastmod></url>`)
  .join("\n")}
</urlset>
`;
write("sitemap.xml", sitemap);
