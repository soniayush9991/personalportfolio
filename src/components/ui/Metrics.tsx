import type { Metric } from "@/data/types";

export default function Metrics({ items, className = "grid-cols-2 sm:grid-cols-4", size = "md" }: { items: Metric[]; className?: string; size?: "sm" | "md" }) {
  if (!items.length) return null;
  return (
    <dl className={`grid gap-x-5 gap-y-5 ${className}`}>
      {items.map((m) => (
        <div key={m.label} className="flex min-w-0 flex-col border-l-2 border-pale pl-3.5">
          <dt className="order-2 mt-0.5 text-[0.8125rem] leading-snug text-ink-soft">{m.label}</dt>
          <dd className={`order-1 font-extrabold tracking-tight ${size === "sm" ? "text-lg" : "text-2xl"}`}>{m.value}</dd>
          {m.note && <dd className="order-3 mt-0.5 text-xs leading-snug text-ink-soft">{m.note}</dd>}
        </div>
      ))}
    </dl>
  );
}
