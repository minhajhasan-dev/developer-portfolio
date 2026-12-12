# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two audiences, weighted about equally:

- **Recruiters and hiring managers** deciding whether to interview Minhajul for a developer role. They scan quickly, often arriving from a resume, LinkedIn or GitHub link, and want proof of skill and a resume to download.
- **Freelance clients** deciding whether to hire Minhajul to build a website or web app. They want to see finished, working products and an easy way to get in touch.

## Product Purpose

The personal portfolio of Minhajul Hasan, a full-stack developer. It shows his projects, skills and background, and turns interested visitors into a next step: opening a project, downloading the resume, or sending a message.

Success: a visitor from either audience can tell what he builds, see working proof, and act on it without hunting.

## Positioning

A full-stack developer (MERN, Ruby on Rails, Astro and more; the site does not single out MERN) whose projects are shipped and inspectable: every project has a live site and its source code. He came to web development from an electrical engineering diploma.

Open: no sharper differentiator has been confirmed yet. Do not invent one.

## Operating Context

- Visitors arrive from links on a resume, LinkedIn, GitHub or X, on desktop and phone.
- They open live project demos and GitHub repositories in new tabs to judge the work.
- They download the resume PDF (hosted on Google Drive) or send a message through the contact form.
- The site is hosted on Vercel, with Vercel Analytics and Speed Insights installed.

## Capabilities and Constraints

- Production URL: https://minhajhasan.vercel.app (no custom domain yet). `SITE_URL` in `src/seo.js` is the single place to change it.
- Target market: clients in the UK, Europe and the US (owner's stated preference). Copy says "available for remote work with clients in the UK, Europe and the US"; it does not claim past clients there beyond the Cyprus projects.
- Stack: React 18, Vite 5, Tailwind CSS 3, React Router 6. Every page is pre-rendered to HTML at build time (`src/entry-server.jsx`, `scripts/prerender.mjs`), with per-page titles, descriptions, canonical URLs, share images and structured data from `src/seo.js`, plus `sitemap.xml`, `robots.txt` and a real `404.html`.
- Routes: `/`, `/projects`, `/projects/<slug>` (one case study per project), `/about-me`, `/skills`.
- Projects live in `src/data/projects.json` (summary, features, stack, links). Each needs `public/work/<slug>.webp`, halftone masks `<slug>-dots.webp` and `<slug>-dots-ink.webp`, and a 1200x630 `<slug>-og.jpg`.
- Contact: form opens WhatsApp (+8801890228914) with the message filled in and also emails a copy through FormSubmit.
- Role title: **full-stack developer** (updated by the owner: the site should not highlight MERN, since he can build in any stack).

## Brand Commitments

- Name: Minhajul Hasan. Handle: `minhajhasan-dev`.
- Profiles: GitHub (minhajhasan-dev), LinkedIn (minhajul-hasan), X (minhajhasan_dev), Facebook (minhajhasan117).
- Voice: first person, direct.
- Do not state years of experience (confirmed). Let the projects make the case.
- Assets: `public/minhaj.png` (portrait), `public/3d-programmer.png` (illustration), `public/code.png` (favicon). No logo.

## Evidence on Hand

- Five projects in `src/data/projects.json`, each with a live link: The Big Bad Wolf and Guido & The Goose (client restaurant websites in Cyprus), MedCampConnect (medical camp platform), Meet Up (video calling app), Share Dine (neighbourhood food sharing). Nomad Ventures was removed because its live site's images are broken.
- Meet Up's repository is under another GitHub account (takbirgazi), so it is likely a team project. Minhajul's role in it is not confirmed.
- Education: Diploma in Engineering (Electrical), Faridpur Polytechnic Institute; Complete Web Development course, Programming Hero.
- Absent, do not fabricate: testimonials, client names, employers or work history, project metrics, years of experience.

## Product Principles

1. **Serve both readers.** A hiring manager and a freelance client should each find proof and a clear next step quickly.
2. **Proof over claims.** Live projects and source code carry the case. No experience counts, invented metrics or borrowed praise.
3. **One identity everywhere.** Full-stack developer, stated the same way on every page.
