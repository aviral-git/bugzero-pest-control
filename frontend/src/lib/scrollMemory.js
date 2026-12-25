/* Where the visitor was on each page. The router calls the first page of every visit "default", so without a name
   of its own a fresh page would open at the scroll position of the page before it. */
export const SCROLL_KEY = "bz-scroll";

export const scrollKey = ({ key, pathname, search, hash }) => (key === "default" ? pathname + search + hash : key);

/* a page opened from a link or the address bar starts at its top; only Reload and Back return to the old place */
export function forgetScrollOnFreshVisit() {
  if (performance.getEntriesByType("navigation")[0]?.type !== "navigate") return;
  try {
    const saved = JSON.parse(sessionStorage.getItem(SCROLL_KEY) || "{}");
    delete saved[scrollKey({ key: "default", ...pick(location) })];
    sessionStorage.setItem(SCROLL_KEY, JSON.stringify(saved));
  } catch {
    /* storage blocked: nothing was saved */
  }
}
const pick = ({ pathname, search, hash }) => ({ pathname, search, hash });
