import type { Status as StatusType } from "@/data/types";

export default function Status({ value }: { value: StatusType }) {
  const live = value === "In production";
  return (
    <span className="chip gap-1.5">
      <span aria-hidden="true" className={`h-1.5 w-1.5 rounded-full ${live ? "bg-primary" : "border border-ink-soft"}`} />
      {value}
    </span>
  );
}

export function Tags({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="chip">
          {t}
        </li>
      ))}
    </ul>
  );
}
