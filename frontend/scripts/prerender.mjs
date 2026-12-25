/* Writes one HTML file per page into dist, from the server build in .ssr */
import fs from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dist = path.join(root, "dist");
const { paths, render } = await import(pathToFileURL(path.join(root, ".ssr", "entry-server.js")));
const template = await fs.readFile(path.join(dist, "index.html"), "utf8");

async function write(route, file) {
  const { head, html } = await render(route);
  const page = template
    .replace(/<!--meta-->[\s\S]*<!--\/meta-->/, () => head)
    .replace("<!--app-->", () => html);
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, page);
}

for (const p of paths) await write(p, path.join(dist, p === "/" ? "index.html" : p));
await write("/not-found", path.join(dist, "error", "404.html")); // Spring Boot shows this for unknown addresses
await fs.rm(path.join(root, ".ssr"), { recursive: true });
console.log(`Prerendered ${paths.length} pages and the 404 page`);
