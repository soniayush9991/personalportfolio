import type { Visual } from "@/data/types";
import { BrowserFrame, PhonePair } from "./Devices";

/**
 * An illustrative loop for work with no screenshot to show. Holds names only, never data.
 * Wraps as simple pills in narrow cards and becomes a ring when there is room (see index.css).
 */
function Schematic({ title, steps }: { title: string; steps: string[] }) {
  return (
    <div className="loop-box">
      <div className="loop">
        <svg aria-hidden="true" viewBox="0 0 400 300">
          <ellipse cx="200" cy="158" rx="142" ry="122" fill="none" stroke="#2563EB" strokeOpacity="0.35" strokeWidth="1.5" strokeDasharray="4 7" />
          <ellipse cx="200" cy="158" rx="96" ry="80" fill="#fff" fillOpacity="0.55" />
        </svg>
        <p className="loop-title">{title}</p>
        <ol aria-label={`${title}: steps in order`}>
          {steps.map((step, i) => (
            <li key={step} className="glass !bg-white/90 flex items-center gap-2 rounded-xl py-1.5 pl-1.5 pr-3 shadow-card">
              <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-primary text-xs font-bold text-white">
                {i + 1}
              </span>
              <span className="text-[0.8125rem] font-semibold leading-tight">{step}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** The framed product visual used on cards and heroes. The note always says what is being shown. */
export default function VisualView({ visual, priority, sizes = "(min-width: 1024px) 520px, 92vw" }: { visual: Visual; priority?: boolean; sizes?: string }) {
  return (
    <figure className="orbs-soft relative isolate flex h-full min-w-0 flex-col justify-center gap-3 overflow-hidden rounded-2xl bg-gradient-to-br from-pale to-surface-alt p-4 sm:p-6">
      <div className="transition-transform duration-500 ease-out group-hover:scale-[1.015]">
        {visual.type === "browser" && <BrowserFrame image={visual.image} alt={visual.alt} sizes={sizes} priority={priority} />}
        {visual.type === "phones" && <PhonePair images={visual.images} priority={priority} />}
        {visual.type === "schematic" && <Schematic title={visual.title} steps={visual.steps} />}
      </div>
      <figcaption className="text-center text-xs font-medium text-ink-soft">{visual.note}</figcaption>
    </figure>
  );
}
