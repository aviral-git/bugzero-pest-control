import { useEffect, useLayoutEffect } from "react";
import { Outlet, ScrollRestoration, useLocation, useMatches } from "react-router";
import { ChatProvider } from "./components/chat/Chat.jsx";
import FloatingBars from "./components/FloatingBars.jsx";
import Footer from "./components/Footer.jsx";
import Header from "./components/Header.jsx";
import PestSprite from "./components/PestSprite.jsx";
import { applyMeta } from "./lib/meta.js";
import { SCROLL_KEY, scrollKey } from "./lib/scrollMemory.js";

/* Links inside a page glide. A new page must start at its place at once, so gliding is on only after it has settled:
   a glide still running when the page starts would add to the jump and end too far down. Must come before ScrollRestoration. */
function JumpToNewPage({ pathname }) {
  useLayoutEffect(() => {
    const html = document.documentElement;
    html.classList.remove("glide");
    html.getClientRects(); // Chrome only notices the change after a reflow
    const id = setTimeout(() => html.classList.add("glide"), 100);
    return () => clearTimeout(id);
  }, [pathname]);
  return null;
}

export default function App() {
  const { pathname } = useLocation();
  const { meta } = useMatches().at(-1).handle;
  useEffect(() => applyMeta(meta, pathname), [meta, pathname]);
  return (
    <ChatProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <PestSprite />
      <Header />
      <main id="main">
        <Outlet key={pathname} />
      </main>
      <Footer />
      <FloatingBars />
      <JumpToNewPage pathname={pathname} />
      <ScrollRestoration storageKey={SCROLL_KEY} getKey={scrollKey} />
    </ChatProvider>
  );
}
