# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted about equally:

- **Freelance clients**, led by restaurants, cafés, bakeries, takeaways, bars and other small local businesses (owner's chosen niche, Dec 2026), deciding whether to hire Minhajul to build their website. They want to see working sites, what's included, and an easy way to get in touch. `/services` is written for them.
- **Recruiters and hiring managers** deciding whether to interview Minhajul for a developer role. They scan quickly, often arriving from LinkedIn or GitHub, and want proof of skill and a resume (`/resume`).

## Product Purpose

The personal portfolio of Minhajul Hasan, a full-stack developer. It shows his projects, skills and background, and turns interested visitors into a next step: opening a project, reading the services or resume, or sending a message.

Success: a visitor from either audience can tell what he builds, see working proof, and act on it without hunting.

## Positioning

A full-stack developer in Bangladesh who builds websites for restaurants, cafés and small local businesses: menus, opening hours, WhatsApp or delivery-app ordering, two languages and local search. He also builds full-stack web apps (React, Node.js, Express, MongoDB, Ruby on Rails) when a project needs accounts, payments or a database. He came to web development from an electrical engineering diploma.

The niche is the differentiator (owner-confirmed). Its proof is the two Cyprus concept sites and the table booking app (added Dec 2026; a concept whose restaurants are made up, source in `~/Documents/Projects/Personal Projects for Portfolio/table-booking`); do not claim restaurant clients. Larkrigg Halt (added Dec 2026), a concept website for a made-up guesthouse, shows work beyond restaurants (source in the same folder under `larkrigg-halt`); do not claim guesthouse clients. Fairhand (added Dec 2026), a concept quote and invoice app for tradespeople, shows a Rails app that handles money (source in the same folder under `fairhand`); its businesses are made up, so do not claim trade clients. Tidewell (added Dec 2026), a concept AI assistant for a made-up dog salon, shows AI kept to the owner's own facts (source in the same folder under `ai-front-desk`); do not claim salon clients. Gol & Glow Boutique (added Dec 2026) is a concept website for a real handmade hair accessory shop in Sandy Springs, Georgia. The shop has not hired Minhajul (owner-confirmed 31 Dec 2026), so do not call it client work or the shop's official site; he will replace it with the real version if they do. Odd Kettle (added Dec 2026), a concept online shop for a made-up coffee roastery, shows a test-mode checkout and stock that cannot be oversold (source in `~/Documents/Projects/Personal Projects for Portfolio/odd-kettle`); subscriptions and the owner’s page were not built when it was added, so do not claim them, and do not claim roastery clients.

## Operating Context

- Visitors arrive from search, AI assistants, LinkedIn, GitHub or X, on desktop and phone.
- They open the live concept sites in new tabs to judge the work.
- They read `/resume` ("Save as PDF" prints a one-page A4 copy via the print styles in `src/index.css`) or send a message through the contact form. The old Google Drive resume link returned 404 on 2026-12-13 and was removed.
- The site is hosted on Vercel, with Vercel Analytics and Speed Insights installed.

## Capabilities and Constraints

- Production URL: https://minhajhasan.com. `SITE_URL` in `src/site.js` is the single place to change it (page tags, structured data, `sitemap.xml`, `robots.txt` and the IndexNow script all read it).
- Target market: clients in the UK, Europe, the US, Canada and Australia (owner's stated preference). Copy says "available for remote work with clients in the UK, Europe, the US, Canada and Australia"; it does not claim past clients there beyond the Cyprus projects.
- Stack: React 18, Vite 5, Tailwind CSS 3, React Router 6. Every page is pre-rendered to HTML at build time (`src/entry-server.jsx`, `scripts/prerender.mjs`), with per-page titles, descriptions, canonical URLs, share images, dates and structured data from `src/seo.js`, plus `sitemap.xml`, `robots.txt` and a real `404.html`. Each page and project carries an `updated` date (YYYY-MM-DD) that drives the sitemap `lastmod`, the structured data and the "Updated" line on project pages: change it when a page's content changes. After a deploy, `npm run indexnow` tells Bing which pages changed.
- Routes: `/`, `/projects`, `/projects/<slug>` (one case study per project), `/services`, `/pricing`, `/writing`, `/writing/<slug>`, `/about-me`, `/skills`, `/resume`. The build also writes `rss.xml` (full article text, used by dev.to's RSS import with the site as canonical) and `llms.txt` (a plain-text map of the site for AI assistants, built from the page titles and descriptions). The Services FAQ lives in `src/data/faqs.json`, which feeds both the page and its `FAQPage` structured data.
- Projects live in `src/data/projects.json` (summary, case-study `sections`, features, stack, links, `seo_title`, `built` month and `updated` date); skills in `src/data/skills.json`; articles in `src/data/posts.json` (title, one `accent` word, description, `published`, `updated`, related `project`, `audience` (`owners` or `developers`; owner articles are listed on `/services` and the home page shows the latest three), and an optional `image`: the article's own 1200x630 share card in `public/writing/<slug>-og.jpg`, otherwise the project's card is used) with bodies in `src/posts/<slug>.jsx` and code samples in `src/posts/snippets/*.txt` (imported with `?raw`). Articles are first person, and every technical claim must match the project's real code. Each needs `public/work/<slug>.webp`, halftone masks `<slug>-dots.webp` and `<slug>-dots-ink.webp`, and a 1200x630 `<slug>-og.jpg`.
- Pitch video: a 30-second film with a voiceover (made by the owner with Remotion) directly under the home hero and again on `/services#pitch`. It starts silently with captions when scrolled into view (owner's request, Dec 2026; browsers allow sound only after a click), with "Play with sound" to restart it with the voiceover. Files live in `public/video/pitch-v1/`: `wide` (16:9, md and up) and `tall` (9:16, phones), each as VP9/Opus WebM plus an H.264 MP4 fallback, `.webp` posters with `-dots` / `-dots-ink` halftone masks, and `captions.en.vtt`. Title, description, upload date and transcript are in `src/data/pitch.json`, which feeds the player, the visible transcript and the `VideoObject` structured data. The upload date (`uploaded`) needs a time and timezone, such as `2026-12-15T05:42:34+06:00`; Google flags a bare date. `/video/*` is served with a one-year immutable cache, so a new cut goes in a new folder (`pitch-v2`) with `base` updated in `pitch.json`, never over the old files. The captions and transcript follow the voiceover word for word.
- Contact: form opens WhatsApp (+8801890228914) with the message filled in and also emails a copy through FormSubmit.
- Role title: **full-stack developer** (updated by the owner: the site should not highlight MERN, since he can build in any stack).
- Location: Bangladesh, stated at country level (owner-confirmed). Bangladesh is GMT+6 all year.
- Pricing: shown on `/pricing` (owner's decision, Dec 2026) in US dollars only. Prices are founding client prices for the first 10 clients, who give a testimonial, a Google review, portfolio permission and a footer credit link in return; `founding.left` in `src/data/pricing.json` is the real number of places left and is updated by hand. Never show a crossed-out "was" price. Payment is nothing upfront, 50% on design approval and 50% before the site goes onto the client's domain. There is no monthly payment plan, because no billing service that can charge cards automatically works from Bangladesh (Stripe, PayPal and Lemon Squeezy are unavailable); care plans are invoiced monthly or yearly. Clients pay by bank transfer to the owner's nsave USD account or with Remitly; account details go with each invoice, never on the site. Every price, plan, payment method and pricing FAQ answer is in `src/data/pricing.json`, which also feeds that page's `FAQPage` structured data. The page is written for small businesses and service companies broadly, not only restaurants.

## Brand Commitments

- Name: Minhajul Hasan. Handle: `minhajhasan-dev`.
- Profiles: GitHub (minhajhasan-dev), LinkedIn (minhajul-hasan), X (minhajhasan_dev), Facebook (minhajhasan117).
- Voice: first person, direct.
- Do not state years of experience (confirmed). Let the projects make the case.
- Assets: `public/minhaj.webp` (portrait shown on the page; `minhaj.png` is the original, used for structured data), `public/3d-programmer.png` (illustration), `public/code.png` (favicon). No logo.

## Evidence on Hand

- Two projects in `src/data/projects.json`, both **concept websites built as pitches** to real Cyprus restaurants, not commissioned work (owner-confirmed): The Big Bad Wolf (Astro, four branches, Foody/Wolt links) and Guido & The Goose (static HTML/JS, WhatsApp ordering). Always label them "Concept website" and never call them client work or the restaurants' official sites. Their case-study facts come from the projects' own source code and notes (`~/Documents/Projects/TheBigBadWolfCyprus`, `~/Documents/Projects/guido&thegoose`).
- MedCampConnect, Meet Up and Share Dine were removed in Dec 2026 as old practice projects (owner's decision). Nomad Ventures was removed earlier because its live site's images are broken.
- Education: Diploma in Engineering (Electrical), Faridpur Polytechnic Institute, 2022; Complete Web Development course, Programming Hero, 2024.
- Absent, do not fabricate: testimonials, client names, paying clients, employers or work history, project metrics, prices, years of experience.

## Product Principles

1. **Serve both readers.** A hiring manager and a freelance client should each find proof and a clear next step quickly.
2. **Proof over claims.** Live projects and source code carry the case. No experience counts, invented metrics or borrowed praise.
3. **One identity everywhere.** Full-stack developer in Bangladesh who builds websites for restaurants and small businesses, stated the same way on every page and profile.
