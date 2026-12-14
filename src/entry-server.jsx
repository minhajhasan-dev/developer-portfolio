import React from "react";
import { renderToStaticMarkup, renderToString } from "react-dom/server";
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouter,
  StaticRouterProvider,
} from "react-router-dom/server";
import { bodies } from "./posts";
import { routes } from "./routes/Routes.jsx";
import { FEED_TITLE, getSeo, indexablePaths, posts, renderHead, SITE_URL } from "./seo";

export { FEED_TITLE, getSeo, indexablePaths, posts, SITE_URL };
export { WHATSAPP_URL } from "./site";

// Renders one URL to HTML at build time.
export async function render(pathname) {
  const handler = createStaticHandler(routes);
  const context = await handler.query(new Request(`${SITE_URL}${pathname}`));
  if (context instanceof Response) throw new Error(`Unexpected redirect for ${pathname}`);
  const router = createStaticRouter(handler.dataRoutes, context);
  const html = renderToString(
    <React.StrictMode>
      <StaticRouterProvider router={router} context={context} hydrate={false} />
    </React.StrictMode>
  );
  return { html, head: renderHead(getSeo(pathname)), status: context.statusCode };
}

// An article's body alone, for the RSS feed. Site links become absolute so
// they still work when the feed is read (or imported) somewhere else.
export function renderPostBody(slug) {
  const Body = bodies[slug];
  if (!Body) throw new Error(`No article body for ${slug}`);
  const html = renderToStaticMarkup(
    <StaticRouter location={`/writing/${slug}`}>
      <Body />
    </StaticRouter>
  );
  return html.replace(/href="\//g, `href="${SITE_URL}/`);
}
