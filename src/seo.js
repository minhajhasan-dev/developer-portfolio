import faqs from "./data/faqs.json";
import pitch from "./data/pitch.json";
import posts from "./data/posts.json";
import pricing from "./data/pricing.json";
import projects from "./data/projects.json";
import skills from "./data/skills.json";
import { SITE_URL } from "./site";

// One place for every page's title, description, canonical URL, dates and
// structured data. Used at build time (pre-rendered HTML, sitemap.xml) and
// in the browser (when navigating between pages).
//
// Dates: when you change what a page says, set its `updated` date below
// (or the project's `updated` in projects.json). The sitemap, the
// structured data and the "Updated" line on project pages all read it, and
// `npm run indexnow` uses it to tell Bing which pages changed.

export { SITE_URL, posts };

const SITE_NAME = "Minhajul Hasan";
const DEFAULT_IMAGE = `${SITE_URL}/og.jpg`;
const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;
const BLOG_ID = `${SITE_URL}/writing#blog`;
export const FEED_TITLE = "Minhajul Hasan: Writing";

const url = (path) => (path === "/" ? `${SITE_URL}/` : `${SITE_URL}${path}`);
const latest = (...dates) => dates.sort().at(-1);
const lastProjectUpdate = latest(...projects.map((p) => p.updated));

// Who the site is about. The same node goes on every page, so any page an
// AI or search engine lands on says who made it.
const PERSON = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Minhajul Hasan",
  alternateName: "Minhaj Hasan",
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/minhaj.png`,
  jobTitle: "Full-stack Developer",
  description:
    "Full-stack developer in Bangladesh who builds websites for restaurants, cafés and small businesses, working remotely with clients in the UK, Europe, the US, Canada and Australia.",
  homeLocation: { "@type": "Country", name: "Bangladesh" },
  knowsAbout: [
    "Full-stack web development",
    "Restaurant websites",
    "Small business websites",
    "WhatsApp ordering",
    "Multilingual websites",
    "Local SEO",
    ...skills.flatMap((g) => g.items.map(([name]) => name)),
  ],
  hasCredential: [
    {
      "@type": "EducationalOccupationalCredential",
      name: "Diploma in Engineering (Electrical)",
      credentialCategory: "diploma",
      dateCreated: "2022",
      recognizedBy: {
        "@type": "EducationalOrganization",
        name: "Faridpur Polytechnic Institute",
      },
    },
    {
      "@type": "EducationalOccupationalCredential",
      name: "Complete Web Development",
      credentialCategory: "certificate",
      dateCreated: "2024",
      recognizedBy: { "@type": "EducationalOrganization", name: "Programming Hero" },
    },
  ],
  alumniOf: [
    { "@type": "EducationalOrganization", name: "Faridpur Polytechnic Institute" },
    { "@type": "EducationalOrganization", name: "Programming Hero" },
  ],
  sameAs: [
    "https://github.com/minhajhasan-dev",
    "https://www.linkedin.com/in/minhajul-hasan",
    "https://twitter.com/minhajhasan_dev",
    "https://www.facebook.com/minhajhasan117",
    "https://www.instagram.com/minhaj_website_developer",
  ],
};

const WEBSITE = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: `${SITE_URL}/`,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
};

// What the Services page offers, for search engines and AI assistants.
const AREA_SERVED = [
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "Place", name: "Europe" },
  { "@type": "Country", name: "United States" },
  { "@type": "Country", name: "Canada" },
  { "@type": "Country", name: "Australia" },
];
const SERVICES = [
  ["restaurant-websites", "Restaurant and café websites", "Websites for restaurants, cafés, bakeries, takeaways and bars, with the menu, opening hours, directions and ordering."],
  ["whatsapp-ordering", "WhatsApp ordering for restaurants", "An order basket on the website that sends each order to the restaurant’s WhatsApp as a ready-written message, with no ordering platform or commission."],
  ["multilingual-websites", "Multilingual small business websites", "Websites in two languages, such as English and Greek, with the tags search engines need to show each visitor the right one."],
  ["local-search", "Local search setup", "Structured data with the address, opening hours and map position for each location, plus titles, descriptions and a sitemap."],
  ["web-apps", "Full-stack web app development", "Web apps with React, Node.js, Express, MongoDB or Ruby on Rails, for projects that need accounts, payments or a database."],
].map(([id, name, description]) => ({
  "@type": "Service",
  "@id": `${SITE_URL}/services#${id}`,
  name,
  description,
  provider: { "@id": PERSON_ID },
  areaServed: AREA_SERVED,
}));

// The Services page's questions and answers, as shown on the page.
const SERVICES_FAQ = {
  "@type": "FAQPage",
  "@id": `${SITE_URL}/services#faq`,
  mainEntity: faqs.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

// The 30-second pitch film, on the home page and the Services page.
const PITCH_VIDEO = {
  "@type": "VideoObject",
  "@id": `${SITE_URL}/services#pitch-video`,
  name: pitch.title,
  description: pitch.description,
  thumbnailUrl: [`${SITE_URL}${pitch.base}/wide.webp`, `${SITE_URL}${pitch.base}/tall.webp`],
  uploadDate: pitch.uploaded,
  duration: `PT${pitch.duration}S`,
  contentUrl: `${SITE_URL}${pitch.base}/wide.mp4`,
  inLanguage: "en",
  transcript: pitch.transcript.join("\n\n"),
  creator: { "@id": PERSON_ID },
  publisher: { "@id": PERSON_ID },
};

const pages = {
  "/": {
    title: "Minhajul Hasan | Restaurant & Small Business Website Developer",
    description:
      "Full-stack developer in Bangladesh building websites for restaurants, cafés and small businesses, with menus, online ordering and local search. Remote, for UK, EU and US clients.",
    updated: latest("2026-12-15", lastProjectUpdate),
    pageType: "WebPage",
    page: { about: { "@id": PERSON_ID }, video: { "@id": PITCH_VIDEO["@id"] } },
    nodes: [PITCH_VIDEO],
  },
  "/projects": {
    title: "Projects | Small Business Websites & Apps by Minhajul Hasan",
    description:
      "Live concept projects: a boutique website, an AI assistant, a quote and invoice app, a guesthouse website, a table booking app and two restaurant websites.",
    updated: latest("2026-12-13", lastProjectUpdate),
    pageType: "CollectionPage",
    crumbs: [["Projects", "/projects"]],
    page: {
      author: { "@id": PERSON_ID },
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
  },
  "/about-me": {
    title: "About Minhajul Hasan | Full-stack Developer",
    description:
      "Minhajul Hasan is a full-stack developer in Bangladesh who builds websites for restaurants and small businesses, working remotely with clients in the UK, Europe, the US, Canada and Australia.",
    updated: "2026-12-31",
    pageType: "ProfilePage",
    crumbs: [["About", "/about-me"]],
    page: {
      dateCreated: "2024-07-04",
      mainEntity: { "@id": PERSON_ID },
    },
  },
  "/skills": {
    title: "Skills | Minhajul Hasan, Full-stack Developer",
    description:
      "The tools Minhajul Hasan builds with: React, Astro, Tailwind CSS, Node.js, Express, Ruby on Rails, MongoDB, Firebase, Claude Code and more.",
    updated: "2026-12-27",
    pageType: "WebPage",
    crumbs: [["Skills", "/skills"]],
    page: { about: { "@id": PERSON_ID } },
  },
  "/services": {
    title: "Websites for Restaurants, Cafés & Small Businesses | Minhajul Hasan",
    description:
      "Websites for restaurants, cafés, bakeries, takeaways, bars and other small businesses: menus, WhatsApp and delivery-app ordering, opening hours, two languages and local search.",
    updated: "2026-12-27",
    pageType: "WebPage",
    crumbs: [["Services", "/services"]],
    page: {
      about: SERVICES.map((s) => ({ "@id": s["@id"] })),
      video: { "@id": PITCH_VIDEO["@id"] },
    },
    nodes: [...SERVICES, SERVICES_FAQ, PITCH_VIDEO],
  },
  "/pricing": {
    title: "Website & Web App Pricing | Minhajul Hasan",
    description:
      `Websites from $${pricing.starter.price} in US dollars, with a free homepage mockup and nothing to pay until you approve the design. Packages, add-ons, care plans and how to pay.`,
    updated: "2026-12-22",
    pageType: "WebPage",
    crumbs: [["Pricing", "/pricing"]],
    page: { about: { "@id": PERSON_ID } },
    nodes: [
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/pricing#faq`,
        mainEntity: pricing.faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  },
  "/resume": {
    title: "Resume | Minhajul Hasan, Full-stack Developer",
    description:
      "Resume of Minhajul Hasan, a full-stack developer in Bangladesh: projects, skills and education. Remote, for clients in the UK, Europe, the US, Canada and Australia.",
    updated: "2026-12-13",
    pageType: "WebPage",
    crumbs: [["Resume", "/resume"]],
    page: { about: { "@id": PERSON_ID } },
  },
  "/writing": {
    title: "Writing | Restaurant Website How-tos by Minhajul Hasan",
    description:
      "How I build websites for restaurants and small businesses: WhatsApp ordering, opening hours that handle late closing, two languages and local search, with the code from real projects.",
    updated: latest(...posts.map((p) => p.updated)),
    pageType: "CollectionPage",
    crumbs: [["Writing", "/writing"]],
    page: { mainEntity: { "@id": BLOG_ID } },
    nodes: [
      {
        "@type": "Blog",
        "@id": BLOG_ID,
        name: FEED_TITLE,
        url: url("/writing"),
        inLanguage: "en",
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        blogPost: posts.map((p) => ({
          "@type": "BlogPosting",
          headline: p.title,
          url: url(`/writing/${p.slug}`),
          datePublished: p.published,
        })),
      },
    ],
  },
};

for (const p of projects) {
  const path = `/projects/${p.slug}`;
  const workId = `${url(path)}#work`;

  // The project itself: the live site or app, which this page describes.
  const work = {
    "@type": "CreativeWork",
    "@id": workId,
    name: p.project_name,
    description: p.description,
    url: p.live_link,
    image: `${SITE_URL}${p.image}`,
    author: { "@id": PERSON_ID },
    genre: p.type,
    dateCreated: p.built,
    keywords: p.technologies_used.join(", "),
    mainEntityOfPage: { "@id": `${url(path)}#webpage` },
  };
  if (p.location) work.spatialCoverage = { "@type": "Place", name: p.location };
  if (p.github_link) {
    work.isBasedOn = {
      "@type": "SoftwareSourceCode",
      name: `${p.project_name} source code`,
      codeRepository: p.github_link,
    };
  }

  pages[path] = {
    title: p.seo_title || `${p.project_name} | ${p.type} by Minhajul Hasan`,
    description: p.description,
    updated: p.updated,
    type: "article",
    image: `${SITE_URL}/work/${p.slug}-og.jpg`,
    pageType: "ItemPage",
    crumbs: [
      ["Projects", "/projects"],
      [p.project_name, path],
    ],
    page: { mainEntity: { "@id": workId } },
    nodes: [work],
  };
}

for (const p of posts) {
  const path = `/writing/${p.slug}`;
  const articleId = `${url(path)}#article`;
  // An article's own share card, else its project's, else the site's.
  const image = p.image
    ? `${SITE_URL}${p.image}`
    : p.project
      ? `${SITE_URL}/work/${p.project}-og.jpg`
      : DEFAULT_IMAGE;
  pages[path] = {
    title: `${p.title} | Minhajul Hasan`,
    description: p.description,
    updated: p.updated,
    published: p.published,
    type: "article",
    image,
    pageType: "WebPage",
    crumbs: [
      ["Writing", "/writing"],
      [p.title, path],
    ],
    page: { mainEntity: { "@id": articleId } },
    nodes: [
      {
        "@type": "BlogPosting",
        "@id": articleId,
        headline: p.title,
        description: p.description,
        datePublished: p.published,
        dateModified: p.updated,
        inLanguage: "en",
        image,
        author: { "@id": PERSON_ID },
        publisher: { "@id": PERSON_ID },
        mainEntityOfPage: { "@id": `${url(path)}#webpage` },
      },
    ],
  };
}

// Every page's graph: who made the site, the site, this page, its
// breadcrumb trail, and anything the page is about.
for (const [path, p] of Object.entries(pages)) {
  const pageId = `${url(path)}#webpage`;
  const graph = [
    PERSON,
    WEBSITE,
    {
      "@type": p.pageType,
      "@id": pageId,
      url: url(path),
      name: p.title,
      description: p.description,
      isPartOf: { "@id": WEBSITE_ID },
      inLanguage: "en",
      dateModified: p.updated,
      ...(p.crumbs && { breadcrumb: { "@id": `${url(path)}#breadcrumb` } }),
      ...p.page,
    },
  ];
  if (p.crumbs) {
    graph.push({
      "@type": "BreadcrumbList",
      "@id": `${url(path)}#breadcrumb`,
      itemListElement: [["Home", "/"], ...p.crumbs].map(([name, itemPath], i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        item: url(itemPath),
      })),
    });
  }
  p.jsonLd = [...graph, ...(p.nodes || [])];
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
    `<meta name="twitter:image" content="${esc(seo.image)}" />`,
    `<link rel="alternate" type="application/rss+xml" title="${FEED_TITLE}" href="${SITE_URL}/rss.xml" />`
  );
  if (seo.published) {
    tags.push(
      `<meta property="article:published_time" content="${seo.published}" />`,
      `<meta property="article:modified_time" content="${seo.updated}" />`,
      `<meta property="article:author" content="${SITE_URL}/about-me" />`
    );
  }
  if (seo.jsonLd?.length) {
    const graph = { "@context": "https://schema.org", "@graph": seo.jsonLd };
    tags.push(
      `<script type="application/ld+json">${JSON.stringify(graph).replace(/</g, "\\u003c")}</script>`
    );
  }
  return tags.join("\n    ");
}
