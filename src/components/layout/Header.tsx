import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav, site } from "@/data/site";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const outside = [document.getElementById("main"), document.querySelector("footer")];
    root.style.overflow = "hidden";
    outside.forEach((el) => el?.setAttribute("inert", ""));
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = "";
      outside.forEach((el) => el?.removeAttribute("inert"));
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-50">
      {/* The blur lives on its own layer: a filtered parent would trap the fixed mobile panel. */}
      <div aria-hidden="true" className={`glass absolute inset-0 !border-x-0 !border-t-0 !border-b-line/70 transition-shadow ${scrolled ? "shadow-[0_8px_24px_-18px_rgb(15_23_42/0.35)]" : ""}`} />
      <nav aria-label="Primary" className="container-page relative flex h-[4.5rem] items-center justify-between gap-6">
        <Link to="/" className="text-2xl font-extrabold tracking-tight" aria-label={`${site.name}, home`}>
          {site.wordmark}
        </Link>
        <ul className="hidden items-center gap-1 lg:flex">
          {nav.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  `relative block px-4 py-3 text-[0.9375rem] font-medium transition-colors after:absolute after:inset-x-4 after:bottom-1 after:h-[3px] after:origin-left after:rounded-full after:bg-primary after:transition-transform ${
                    isActive ? "text-primary after:scale-x-100" : "text-ink hover:text-primary after:scale-x-0"
                  }`
                }
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <Link to="/contact" className="btn btn-primary hidden sm:inline-flex">
            Get in Touch
          </Link>
          <button
            ref={toggle}
            type="button"
            className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-surface lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
          </button>
        </div>
      </nav>
      {open && (
        <div id="mobile-menu" className="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-ink/30 lg:hidden" onClick={() => setOpen(false)}>
          <div className="glass-frozen !rounded-none !border-x-0 px-5 pb-6 pt-2" onClick={(e) => e.stopPropagation()}>
            <ul>
              {[...nav, { to: "/contact", label: "Get in Touch" }].map((item) => (
                <li key={item.to} className="border-b border-line/70 last:border-0">
                  <NavLink
                    to={item.to}
                    end={item.to === "/"}
                    onClick={() => setOpen(false)}
                    className={({ isActive }) => `flex min-h-[3.25rem] items-center text-lg font-semibold ${isActive ? "text-primary" : "text-ink"}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}
    </header>
  );
}
