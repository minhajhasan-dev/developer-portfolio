# Minhajul Hasan: portfolio

The website of **Minhajul Hasan**, a full-stack developer in Bangladesh who builds websites for restaurants, cafés and small businesses, working remotely with clients in the UK, Europe, the US, Canada and Australia.

**Live site:** https://minhajhasan.com

- [Services](https://minhajhasan.com/services): what goes into a restaurant or small business website
- [Projects](https://minhajhasan.com/projects): concept websites, a table booking app, a quote and invoice app and an AI assistant, with case studies
- [Writing](https://minhajhasan.com/writing): how the ordering, opening hours and other features are built
- [Resume](https://minhajhasan.com/resume)

## How the site is built

React 18, Vite 5, Tailwind CSS 3 and React Router 6. Every page is pre-rendered to static HTML at build time, so search engines and AI assistants read the full content without running JavaScript. Each page has its own title, description, canonical URL, share image and schema.org structured data (Person, WebSite, ProfilePage, Service, BlogPosting and more), and the build also writes `sitemap.xml`, `robots.txt`, `rss.xml` and a real `404.html`.

```bash
npm install
npm run dev        # local development
npm run build      # client build, server build, then pre-render every page
npm run preview    # serve the built site
npm run indexnow   # after a deploy: tell Bing which pages changed (-- --all for every page)
```

Where things live:

- `src/site.js`: the production address, used everywhere
- `src/seo.js`: titles, descriptions, dates and structured data for every page
- `src/data/`: projects, skills and article metadata
- `src/posts/`: article bodies
- `scripts/prerender.mjs`: turns the built app into one HTML file per page, plus the sitemap, robots.txt and RSS feed

Hosted on Vercel.
