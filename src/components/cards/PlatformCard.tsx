import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Platform } from "@/data/types";
import ExternalLink from "../ui/ExternalLink";
import Metrics from "../ui/Metrics";
import Status, { Tags } from "../ui/Status";
import VisualView from "../ui/VisualView";

export default function PlatformCard({ platform: p, flip }: { platform: Platform; flip?: boolean }) {
  return (
    <article id={p.id} className={`card group grid min-w-0 gap-5 p-3 sm:p-4 lg:gap-10 ${flip ? "lg:grid-cols-[1fr_1.2fr]" : "lg:grid-cols-[1.2fr_1fr]"}`}>
      <div className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>
        <VisualView visual={p.visual} sizes="(min-width: 1024px) 620px, 92vw" />
      </div>
      <div className="flex min-w-0 flex-col justify-center px-2 pb-3 lg:px-4 lg:py-6">
        <div className="flex flex-wrap gap-2">
          <span className="tag">{p.tag}</span>
          <Status value={p.status} />
        </div>
        <h2 className="mt-4 text-h3">{p.name}</h2>
        {p.subtitle && <p className="mt-1.5 font-semibold">{p.subtitle}</p>}
        <p className="mt-3 text-ink-soft">{p.description}</p>
        <div className="mt-5">
          <Tags label="Highlights" items={p.highlights} />
        </div>
        {p.metrics.length > 0 && (
          <div className="mt-6">
            <Metrics size="sm" items={p.metrics} className="grid-cols-2 sm:grid-cols-3" />
          </div>
        )}
        <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
          <Link to={`/case-studies/${p.caseStudy}`} className="btn btn-secondary">
            View project<span className="sr-only">: {p.name}</span> <ArrowRight size={18} aria-hidden="true" />
          </Link>
          {p.link && <ExternalLink {...p.link} context={p.name} />}
        </div>
      </div>
    </article>
  );
}
