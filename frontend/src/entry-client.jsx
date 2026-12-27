import { createRoot, hydrateRoot } from "react-dom/client";
import { createBrowserRouter, matchRoutes } from "react-router";
import { RouterProvider } from "react-router/dom";
import { startAnalytics } from "./lib/analytics.js";
import { saveEarlyInput } from "./lib/earlyInput.js";
import { forgetScrollOnFreshVisit } from "./lib/scrollMemory.js";
import { createRoutes } from "./routes.jsx";
import "./styles/site.css";

/* the home page has one address, also for links that end in index.html */
if (location.pathname === "/index.html") history.replaceState(null, "", "/" + location.search + location.hash);

const routes = createRoutes();

/* load the code of the first page before React starts, so that it matches the HTML already on screen */
await Promise.all(
  (matchRoutes(routes, location) || [])
    .filter((m) => m.route.lazy)
    .map(async ({ route }) => Object.assign(route, await route.lazy(), { lazy: undefined })),
);

forgetScrollOnFreshVisit();

const root = document.getElementById("root");
const app = <RouterProvider router={createBrowserRouter(routes)} />;
if (root.firstElementChild) {
  saveEarlyInput();
  hydrateRoot(root, app);
} else createRoot(root).render(app);

startAnalytics();
