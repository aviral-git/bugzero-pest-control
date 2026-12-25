import { ORIGIN } from "../config/site.js";

const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

/* the <head> tags of one page: written into the HTML at build time, and swapped when the visitor moves on */
export function metaTags(meta, path) {
  const title = esc(meta.title),
    text = esc(meta.description || ""),
    url = ORIGIN + path,
    image = `${ORIGIN}/share.png`;
  if (meta.noindex)
    return `<title>${title}</title><meta name="description" content="${text}"><meta name="robots" content="noindex">`;
  return [
    `<title>${title}</title>`,
    `<meta name="description" content="${text}">`,
    `<meta name="robots" content="index,follow,max-image-preview:large">`,
    `<link rel="canonical" href="${url}">`,
    `<meta property="og:title" content="${title}">`,
    `<meta property="og:description" content="${text}">`,
    `<meta property="og:type" content="website">`,
    `<meta property="og:site_name" content="BugZero">`,
    `<meta property="og:image" content="${image}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta name="twitter:card" content="summary_large_image">`,
    `<meta name="twitter:title" content="${title}">`,
    `<meta name="twitter:description" content="${text}">`,
    `<meta name="twitter:image" content="${image}">`,
    ...(meta.hero ? [`<link rel="preload" href="${meta.hero}" as="image" fetchpriority="high">`] : []),
    ...(meta.jsonLd || []).map(
      (d) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, "\\u003c")}</script>`,
    ),
  ].join("\n");
}

const OURS =
  'title,meta[name="description"],meta[name="robots"],link[rel="canonical"],link[rel="preload"][as="image"],meta[property^="og:"],meta[name^="twitter:"],script[type="application/ld+json"]';

export function applyMeta(meta, path) {
  const t = document.createElement("template");
  t.innerHTML = metaTags(meta, path);
  document.head.querySelectorAll(OURS).forEach((e) => e.remove());
  document.head.append(t.content);
}
