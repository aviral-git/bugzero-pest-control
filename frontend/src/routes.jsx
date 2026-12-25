import App from "./App.jsx";
import { PAGES, notFound } from "./pages/index.js";

const lazy = (load) => async () => {
  const page = await load();
  return { Component: page.default, handle: { meta: page.meta } };
};

export const createRoutes = () => [
  {
    Component: App,
    children: [
      ...Object.entries(PAGES).map(([path, load]) => ({ path, lazy: lazy(load) })),
      { path: "*", lazy: lazy(notFound) },
    ],
  },
];
