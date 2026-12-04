import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

/** Filter state mirrored in ?category= so filtered views can be shared. */
export function useCategory<T extends string>(options: readonly T[]) {
  const [params, setParams] = useSearchParams();
  // Starts unfiltered so the first client render matches the prerendered page.
  const [active, setActive] = useState<T | null>(null);
  const wanted = params.get("category");

  useEffect(() => {
    setActive(options.find((o) => slug(o) === wanted) ?? null);
  }, [wanted, options]);

  const select = (value: T | null) => setParams(value ? { category: slug(value) } : {}, { replace: true, preventScrollReset: true });
  return [active, select] as const;
}

export default function Filters<T extends string>({ allLabel, options, active, onSelect, count, noun }: { allLabel: string; options: readonly T[]; active: T | null; onSelect: (v: T | null) => void; count: number; noun: string }) {
  return (
    <>
      <div role="group" aria-label="Filter by category" className="glass-frozen -mx-1 flex gap-1.5 overflow-x-auto rounded-2xl p-1.5 sm:inline-flex sm:max-w-full sm:flex-wrap sm:rounded-full">
        {[null, ...options].map((o) => (
          <button
            key={o ?? "all"}
            type="button"
            aria-pressed={active === o}
            onClick={() => onSelect(o)}
            className={`min-h-[2.75rem] shrink-0 whitespace-nowrap rounded-full px-5 text-sm font-semibold transition-colors ${active === o ? "bg-primary text-white" : "text-ink hover:bg-pale"}`}
          >
            {o ?? allLabel}
          </button>
        ))}
      </div>
      <p role="status" className="sr-only">
        Showing {count} {noun}
        {active ? ` in ${active}` : ""}
      </p>
    </>
  );
}
