import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import type { App } from "@/data/types";
import ExternalLink from "../ui/ExternalLink";
import Gallery from "../ui/Gallery";
import Status, { Tags } from "../ui/Status";
import VisualView from "../ui/VisualView";

export default function AppCard({ app, flip }: { app: App; flip?: boolean }) {
  return (
    <article id={app.id} className="card group grid min-w-0 gap-5 p-3 sm:p-4 lg:grid-cols-2 lg:gap-10">
      <div className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>
        <VisualView visual={app.visual} />
      </div>
      <div className="flex min-w-0 flex-col justify-center px-2 pb-3 lg:px-4 lg:py-6">
        <div className="flex flex-wrap gap-2">
          {app.categories.map((c) => (
            <span key={c} className="tag">{c}</span>
          ))}
          <Status value={app.status} />
        </div>
        <h2 className="mt-4 text-h3">{app.name}</h2>
        <p className="mt-2 font-semibold">{app.tagline}</p>
        <p className="mt-3 text-ink-soft">{app.description}</p>
        <ul aria-label="Key features" className="mt-5 grid gap-x-4 gap-y-2.5 sm:grid-cols-2">
          {app.features.slice(0, 4).map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm font-medium">
              <Check size={17} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" /> {f}
            </li>
          ))}
        </ul>
        {app.features.length > 4 && <p className="mt-3 text-sm text-ink-soft">Also: {app.features.slice(4).join(", ")}.</p>}
        <div className="mt-6">
          <Tags label="Technology" items={app.stack} />
        </div>
        {app.note && <p className="mt-4 text-xs leading-relaxed text-ink-soft">{app.note}</p>}
        {(app.link || app.caseStudy) && (
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
            {app.link && <ExternalLink {...app.link} context={app.name} className="btn btn-primary" />}
            {app.caseStudy && (
              <Link to={`/case-studies/${app.caseStudy}`} className="link-arrow">
                Related case study <ArrowRight size={18} aria-hidden="true" />
              </Link>
            )}
          </div>
        )}
      </div>
      {app.deepDives?.map((d) => <DeepDive key={d.title} {...d} />)}
    </article>
  );
}

function DeepDive({ title, steps, modesTitle, modes, screens, caption }: NonNullable<App["deepDives"]>[number]) {
  return (
    <div className="order-last min-w-0 border-t border-line px-2 pb-3 pt-7 lg:col-span-2 lg:px-4">
      <h3 className="text-lg font-bold">{title}</h3>
      {steps && (
        <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-xl bg-surface-alt p-4">
              <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-lg bg-primary text-xs font-bold text-white">{i + 1}</span>
              <p className="mt-3 text-sm font-bold">{s.title}</p>
              <p className="mt-1 text-[0.8125rem] leading-relaxed text-ink-soft">{s.body}</p>
            </li>
          ))}
        </ol>
      )}
      {modes && (
        <>
          <h4 className="mt-8 font-bold">{modesTitle}</h4>
          <dl className="mt-4 grid gap-3 md:grid-cols-3">
            {modes.map((m) => (
              <div key={m.title} className="rounded-xl border border-primary/20 bg-pale/50 p-4">
                <dt className="text-sm font-bold text-primary-hover">{m.title}</dt>
                <dd className="mt-1 text-[0.8125rem] leading-relaxed text-ink-soft">{m.body}</dd>
              </div>
            ))}
          </dl>
        </>
      )}
      <div className={steps ? "mt-8" : "mt-4"}>
        <Gallery shots={screens} />
      </div>
      {caption && <p className="mt-4 text-xs leading-relaxed text-ink-soft">{caption}</p>}
    </div>
  );
}
