import { Link } from "react-router-dom";
import CodeBlock from "../components/CodeBlock";
import build from "./snippets/prerender-build.txt?raw";
import hydrate from "./snippets/prerender-hydrate.txt?raw";
import loop from "./snippets/prerender-loop.txt?raw";
import render from "./snippets/prerender-render.txt?raw";

const ext = { target: "_blank", rel: "noopener noreferrer" };

const check = `curl -s https://your-site.com/ | grep -c "a sentence from your page"`;

const AICrawlersDontRunJavaScript = () => (
  <>
    <p>
      Here’s a quick test. Pick a sentence that appears on your homepage, then
      run this in a terminal:
    </p>
    <CodeBlock code={check} label="Checking whether a page's text is in its HTML" />
    <p>
      If it prints <code>0</code>, that sentence isn’t in the HTML your server
      sends. Your browser shows it because JavaScript adds it after the page
      loads. ChatGPT’s crawler probably never sees it.
    </p>
    <p>
      That was the case for this site, a React and Vite single-page app, until
      I pre-rendered it. Here’s why it matters, and exactly how I did it without
      moving to Next.js.
    </p>

    <h2>What AI crawlers actually read</h2>
    <p>
      In a{" "}
      <a href="https://vercel.com/blog/the-rise-of-the-ai-crawler" {...ext}>
        December 2024 study with MERJ
      </a>
      , Vercel looked at real crawler traffic across its network and reported
      that “none of the major AI crawlers currently render JavaScript”. The
      list included OpenAI’s GPTBot, OAI-SearchBot and ChatGPT-User,
      Anthropic’s ClaudeBot, PerplexityBot, Meta’s and ByteDance’s crawlers.
    </p>
    <p>
      They do download JavaScript files. On nextjs.org, JavaScript made up
      11.5% of ChatGPT’s fetches and 23.84% of Claude’s. They just don’t run
      them. The exceptions were Google’s Gemini, which uses Googlebot’s
      rendering, and AppleBot, which renders pages in a browser.
    </p>
    <p>
      The study is two years old, and crawlers change. But the safe assumption
      hasn’t: if it isn’t in the HTML, an AI assistant may not know it exists.
      For a portfolio or a small business site, that means your name, what you
      do and your contact details may be missing from the answers people now
      get from ChatGPT and Perplexity.
    </p>

    <h2>What a plain Vite app sends</h2>
    <p>
      A standard Vite and React build ships one <code>index.html</code> with an
      empty <code>{'<div id="root"></div>'}</code> and a script tag.
      Every route gets that same empty shell, with the same title and
      description. Everything a person reads arrives later, from JavaScript.
    </p>
    <p>
      The usual advice is to move to Next.js, Astro or Remix. For a site with
      ten or twenty pages whose content changes when I deploy, that’s more
      migration than I need. Rendering every route to HTML once, at build
      time, gets the same result for crawlers.
    </p>

    <h2>The build, in three steps</h2>
    <p>The whole setup is one line in <code>package.json</code>:</p>
    <CodeBlock code={build} label="The build script in package.json" />
    <ol>
      <li>The normal client build, which produces the JavaScript and CSS.</li>
      <li>
        A second, server-side build of a small entry file, so the same React
        components can run in Node.
      </li>
      <li>
        A Node script that renders every page into the HTML template and writes
        one file per route.
      </li>
    </ol>

    <h2>Rendering one URL</h2>
    <p>
      The server entry uses React Router’s static handler, the same route
      objects as the browser, and <code>renderToString</code>. It also returns
      the page’s <code>&lt;head&gt;</code> tags, built from the same SEO module
      the browser uses:
    </p>
    <CodeBlock code={render} label="src/entry-server.jsx: rendering one URL" />
    <p>
      One setting made this painless. With <code>ssr: {"{ noExternal: true }"}</code>{" "}
      in <code>vite.config.js</code>, Vite bundles the dependencies into the
      server build, so it runs in plain Node without ESM and CommonJS
      arguments.
    </p>

    <h2>Writing a file per route</h2>
    <p>
      The pre-render script imports that server build, renders every path the
      site should list, and drops the result into the built{" "}
      <code>index.html</code>:
    </p>
    <CodeBlock code={loop} label="scripts/prerender.mjs: one HTML file per route" />
    <p>
      The list of paths comes from the same module that holds every page’s
      title, description and structured data, so a new page can’t ship without
      them, and a page that renders as anything but a 200 fails the build.
      Hosting does the rest: with <code>cleanUrls</code> on Vercel,{" "}
      <code>/services</code> serves <code>services.html</code>. There’s also a
      real <code>404.html</code>, instead of a soft 404 that answers 200.
    </p>

    <h2>Taking over in the browser</h2>
    <p>
      In production, the page arrives with its HTML already inside{" "}
      <code>#root</code>, so React attaches to it instead of drawing it again.
      In development the root is empty, so it renders as usual:
    </p>
    <CodeBlock code={hydrate} label="src/main.jsx: hydrate or render" />
    <p>
      After that it’s an ordinary single-page app. A small hook updates the
      title, description, canonical URL and share tags on each client-side
      navigation, from the same SEO module the build used.
    </p>

    <h2>Things to watch for</h2>
    <ul>
      <li>
        <strong>Scroll animations that hide content.</strong> Headings that
        slide in on scroll start hidden. A crawler never scrolls, so it would
        see them hidden forever. On this site, nothing is hidden until the
        visitor actually scrolls, and then only headings still below the screen
        wait for their entrance.
      </li>
      <li>
        <strong>Anything that loads in <code>useEffect</code>.</strong> Data
        fetched after mount isn’t in the pre-rendered HTML. If it matters for
        search, it has to be available at build time.
      </li>
      <li>
        <strong>Code that touches <code>window</code> while rendering.</strong>{" "}
        It crashes the build. Browser-only work belongs in effects and event
        handlers.
      </li>
      <li>
        <strong>Sitemap dates.</strong> I first set <code>lastmod</code> to the
        build date, so every page looked changed on every deploy. Now each page
        carries the date its content last changed, and the sitemap uses that.
      </li>
    </ul>

    <h2>Is it worth it?</h2>
    <p>
      For a site whose content changes when you deploy, yes. The build takes a
      few seconds longer, the hosting stays static, and every page now ships
      its full text, its own title and description, and its structured data in
      the first response. Run the <code>curl</code> test from the top of this
      article against any page of this site, and the text is there.
    </p>
    <p>
      If your content changes every minute, or you have thousands of pages,
      a framework with server rendering is the better fit. And if you’re
      starting fresh, a static-first framework does this by default: I built
      the <Link to="/projects/the-big-bad-wolf">Big Bad Wolf</Link> restaurant
      concept with Astro for exactly that reason.
    </p>
    <p>
      I build websites for restaurants and small businesses, where being
      readable by search engines and AI assistants matters more every month.
      If that’s you, I also wrote about{" "}
      <Link to="/writing/will-chatgpt-recommend-your-restaurant">
        what AI search reads about a restaurant
      </Link>
      .
    </p>
  </>
);

export default AICrawlersDontRunJavaScript;
