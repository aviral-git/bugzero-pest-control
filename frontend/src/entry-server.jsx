/* Used only while building: turns every page into plain HTML for search engines and fast first loads. */
import { renderToString } from "react-dom/server";
import { createStaticHandler, createStaticRouter, StaticRouterProvider } from "react-router";
import { ORIGIN } from "./config/site.js";
import { metaTags } from "./lib/meta.js";
import { PAGES } from "./pages/index.js";
import { createRoutes } from "./routes.jsx";

export const paths = Object.keys(PAGES);

export async function render(path) {
  const handler = createStaticHandler(createRoutes());
  const context = await handler.query(new Request(ORIGIN + path));
  const router = createStaticRouter(handler.dataRoutes, context);
  const { meta } = context.matches.at(-1).route.handle;
  return {
    head: metaTags(meta, path),
    html: renderToString(<StaticRouterProvider router={router} context={context} hydrate={false} />),
  };
}
