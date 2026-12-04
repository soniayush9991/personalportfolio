import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { CaseStudy } from "@/data/types";
import Metrics from "../ui/Metrics";
import Status from "../ui/Status";
import VisualView from "../ui/VisualView";

/** variant "row" is the large library card, "tile" the compact grid card. */
export default function CaseStudyCard({ study, variant = "row", heading: Heading = "h3" }: { study: CaseStudy; variant?: "row" | "tile"; heading?: "h2" | "h3" }) {
  const row = variant === "row";
  return (
    <article className={`card card-hover group relative grid h-full min-w-0 gap-5 p-3 sm:p-4 ${row ? "lg:grid-cols-[1.02fr_1fr] lg:gap-8" : "grid-rows-[auto_1fr]"}`}>
      <VisualView visual={study.visual} sizes={row ? undefined : "(min-width: 768px) 460px, 92vw"} />
      <div className={`flex min-w-0 flex-col px-2 pb-3 ${row ? "justify-center lg:py-4 lg:pr-5" : ""}`}>
        <div className="flex flex-wrap items-center gap-2">
          <span className="tag">{study.tag}</span>
          <Status value={study.status} />
        </div>
        <Heading className="mt-4 text-h3">
          <Link to={`/case-studies/${study.slug}`} className="after:absolute after:inset-0 after:rounded-card">
            {study.title}
          </Link>
        </Heading>
        <p className="mt-3 text-ink-soft">{study.summary}</p>
        {study.cardMetrics.length > 0 && (
          <div className="mt-6">
            <Metrics size={row ? "md" : "sm"} items={study.cardMetrics} className="grid-cols-2" />
          </div>
        )}
        <span aria-hidden="true" className="link-arrow mt-auto pt-5">
          View case study <ArrowRight size={18} />
        </span>
      </div>
    </article>
  );
}
