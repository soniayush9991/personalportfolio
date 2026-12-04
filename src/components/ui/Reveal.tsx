import { useEffect, useRef, type ReactNode } from "react";

/**
 * Gentle fade-in on entry. Content is visible by default (prerender, no JS);
 * only elements still below the fold are hidden until they scroll into view.
 */
export default function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window) || el.getBoundingClientRect().top < window.innerHeight) return;
    el.dataset.reveal = "hidden";
    const show = () => (el.dataset.reveal = "shown");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        show();
        io.disconnect();
      },
      { rootMargin: "0px 0px -5% 0px" },
    );
    io.observe(el);
    window.addEventListener("beforeprint", show);
    el.addEventListener("focusin", show);
    return () => {
      io.disconnect();
      window.removeEventListener("beforeprint", show);
      el.removeEventListener("focusin", show);
    };
  }, []);
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
