import { ArrowDown, ArrowRight } from "lucide-react";
import type { Flow } from "@/data/types";

export default function FlowDiagram({ flow }: { flow: Flow }) {
  return (
    <figure className="rounded-2xl bg-surface-alt p-4 sm:p-6">
      <p className="mb-4 text-sm font-bold">{flow.title}</p>
      <ol className="flex flex-col gap-2 md:flex-row md:items-stretch">
        {flow.stages.map((stage, i) => (
          <li key={stage.title} className="flex flex-col items-center gap-2 md:min-w-0 md:flex-1 md:flex-row">
            <div className="card w-full self-stretch !rounded-xl p-3.5">
              <p className="text-xs font-bold text-primary-hover">{stage.title}</p>
              <ul className="mt-2 space-y-1.5">
                {stage.items.map((item) => (
                  <li key={item} className="rounded-lg bg-pale/60 px-2.5 py-1.5 text-[0.8125rem] font-medium leading-snug">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            {i < flow.stages.length - 1 && (
              <>
                <ArrowDown aria-hidden="true" size={18} className="shrink-0 text-primary md:hidden" />
                <ArrowRight aria-hidden="true" size={16} className="hidden shrink-0 text-primary md:block" />
              </>
            )}
          </li>
        ))}
      </ol>
      <figcaption className="mt-4 text-xs text-ink-soft">{flow.caption}</figcaption>
    </figure>
  );
}
