import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { trackPageView } from "@/lib/analytics";
import { applyMeta } from "@/lib/seo";
import Footer from "./Footer";
import Header from "./Header";

export default function Layout() {
  const { pathname, hash } = useLocation();
  const main = useRef<HTMLElement>(null);
  const first = useRef(pathname);
  // The page transition only runs after a real navigation, never on first load.
  const [navigated, setNavigated] = useState(false);

  useEffect(() => {
    applyMeta(pathname);
    trackPageView(pathname);
    if (first.current === pathname && !navigated) return;
    setNavigated(true);
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
      // Images and fonts can nudge the layout right after navigation; settle at the very top.
      requestAnimationFrame(() => window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior }));
      main.current?.focus({ preventScroll: true });
    }
    // Only a path change should move the page; filters and in-page anchors must not.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  useEffect(() => {
    if (hash) document.getElementById(hash.slice(1))?.scrollIntoView();
  }, [hash, pathname]);

  return (
    <>
      <a href="#main" className="btn btn-primary fixed left-4 top-3 z-[60] -translate-y-24 focus:translate-y-0">
        Skip to content
      </a>
      <Header />
      <main id="main" ref={main} tabIndex={-1} className="outline-none">
        <div key={pathname} className={navigated ? "page-enter" : undefined}>
          <Outlet />
        </div>
      </main>
      <Footer />
    </>
  );
}
