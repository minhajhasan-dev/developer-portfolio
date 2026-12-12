import projects from "./data/projects.json";

// One place for every page's title, description, canonical URL and
// structured data. Used at build time (pre-rendered HTML) and in the
// browser (when navigating between pages).

export const SITE_URL = "https://minhajhasan.vercel.app";
const SITE_NAME = "Minhajul Hasan";
const DEFAULT_IMAGE = `${SITE_URL}/og.jpg`;

const PERSON = {
  "@type": "Person",
  "@id": `${SITE_URL}/#person`,
  name: "Minhajul Hasan",
  alternateName: "Minhaj Hasan",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/minhaj.png`,
  jobTitle: "Full-stack Developer",
  description:
    "Full-stack developer building websites and web apps, available for remote work with clients in the UK, Europe and the US.",
  knowsAbout: [
    "React",
    "Node.js",
    "Ruby on Rails",
    "Astro",
    "MongoDB",
    "Tailwind CSS",
    "Web development",
  ],
  alumniOf: {
    "@type": "EducationalOrganization",
    name: "Faridpur Polytechnic Institute",
  },
  sameAs: [
    "https://github.com/minhajhasan-dev",
    "https://www.linkedin.com/in/minhajul-hasan",
    "https://twitter.com/minhajhasan_dev",
    "https://www.facebook.com/minhajhasan117",
  ],
};

const url = (path) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);

const breadcrumbs = (items) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: url(path),
  })),
});

const pages = {
  "/": {
    title: "Minhajul Hasan | Full-stack Developer for UK, EU & US Clients",
    description:
      "Full-stack developer building fast websites and web apps with React, Node.js, Ruby on Rails and Astro. Available for remote projects with UK, EU and US clients.",
    jsonLd: [
      PERSON,
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        publisher: { "@id": PERSON["@id"] },
      },
    ],
  },
  "/projects": {
    title: "Projects | Minhajul Hasan, Full-stack Developer",
    description:
      "Live websites and web apps by Minhajul Hasan: restaurant websites in Cyprus, a video calling app, a medical camp platform and more.",
    jsonLd: [
      {
        "@type": "CollectionPage",
        name: "Projects by Minhajul Hasan",
        url: url("/projects"),
        author: { "@id": PERSON["@id"] },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: projects.map((p, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: url(`/projects/${p.slug}`),
            name: p.project_name,
          })),
        },
      },
      breadcrumbs([
        ["Home", "/"],
        ["Projects", "/projects"],
      ]),
    ],
  },
  "/about-me": {
    title: "About Minhajul Hasan | Full-stack Developer",
    description:
      "Minhajul Hasan is a full-stack developer with an electrical engineering background, available for remote work with clients in the UK, Europe and the US.",
    jsonLd: [
      {
        "@type": "ProfilePage",
        url: url("/about-me"),
        mainEntity: PERSON,
      },
    ],
  },
  "/skills": {
    title: "Skills | Minhajul Hasan, Full-stack Developer",
    description:
      "The tools Minhajul Hasan builds with: React, Astro, Tailwind CSS, Node.js, Express, Ruby on Rails, MongoDB, Firebase, Claude Code and more.",
    jsonLd: [],
  },
};

for (const p of projects) {
  const path = `/projects/${p.slug}`;
  pages[path] = {
    title: `${p.project_name} | ${p.type} by Minhajul Hasan`,
    description: p.description,
    type: "article",
    image: `${SITE_URL}/work/${p.slug}-og.jpg`,
    jsonLd: [
      {
        "@type": "CreativeWork",
        name: p.project_name,
        description: p.description,
        url: url(path),
        image: `${SITE_URL}${p.image}`,
        author: { "@id": PERSON["@id"] },
        keywords: p.technologies_used.join(", "),
      },
      breadcrumbs([
        ["Home", "/"],
        ["Projects", "/projects"],
        [p.project_name, path],
      ]),
    ],
  };
}

const NOT_FOUND = {
  title: "Page not found | Minhajul Hasan",
  description: "This page doesn’t exist. Head back to the portfolio of Minhajul Hasan.",
  noindex: true,
  jsonLd: [],
};

export function getSeo(pathname) {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  const page = pages[path];
  if (!page) return { ...NOT_FOUND, path, canonical: null, image: DEFAULT_IMAGE };
  return {
    type: "website",
    image: DEFAULT_IMAGE,
    ...page,
    path,
    canonical: url(path),
  };
}

// Every page that should be built to HTML and listed in the sitemap.
export const indexablePaths = Object.keys(pages);

const esc = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

// <head> tags for the pre-rendered HTML.
export function renderHead(seo) {
  const tags = [
    `<title>${esc(seo.title)}</title>`,
    `<meta name="description" content="${esc(seo.description)}" />`,
  ];
  if (seo.noindex) tags.push(`<meta name="robots" content="noindex" />`);
  if (seo.canonical) {
    tags.push(
      `<link rel="canonical" href="${esc(seo.canonical)}" />`,
      `<meta property="og:url" content="${esc(seo.canonical)}" />`
    );
  }
  tags.push(
    `<meta property="og:type" content="${seo.type || "website"}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:locale" content="en_GB" />`,
    `<meta property="og:title" content="${esc(seo.title)}" />`,
    `<meta property="og:description" content="${esc(seo.description)}" />`,
    `<meta property="og:image" content="${esc(seo.image)}" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(seo.title)}" />`,
    `<meta name="twitter:description" content="${esc(seo.description)}" />`,
    `<meta name="twitter:image" content="${esc(seo.image)}" />`
  );
  if (seo.jsonLd?.length) {
    const graph = { "@context": "https://schema.org", "@graph": seo.jsonLd };
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>`
    );
  }
  return tags.join("\n    ");
}
