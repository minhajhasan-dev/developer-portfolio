import React from "react";
import { renderToString } from "react-dom/server";
import {
  createStaticHandler,
  createStaticRouter,
  StaticRouterProvider,
} from "react-router-dom/server";
import { routes } from "./routes/Routes.jsx";
import { getSeo, indexablePaths, renderHead, SITE_URL } from "./seo";

export { indexablePaths, SITE_URL };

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
