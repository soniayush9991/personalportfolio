import { ArrowLeft, Check } from "lucide-react";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import CaseStudyCard from "@/components/cards/CaseStudyCard";
import CTASection from "@/components/ui/CTASection";
import ExternalLink from "@/components/ui/ExternalLink";
import FlowDiagram from "@/components/ui/FlowDiagram";
import Gallery from "@/components/ui/Gallery";
import Metrics from "@/components/ui/Metrics";
import Ridge from "@/components/ui/Ridge";
import Status, { Tags } from "@/components/ui/Status";
import VisualView from "@/components/ui/VisualView";
import { getCaseStudy } from "@/data/caseStudies";
import type { Block, CaseStudy } from "@/data/types";
import NotFound from "./NotFound";

const Prose = ({ items }: { items: string[] }) => (
  <div className="space-y-4 text-lead text-ink-soft">
    {items.map((p) => (
      <p key={p}>{p}</p>
    ))}
  </div>
);

const Checklist = ({ items }: { items: string[] }) => (
  <ul className="space-y-3">
    {items.map((i) => (
      <li key={i} className="flex gap-3">
        <Check size={20} aria-hidden="true" className="mt-0.5 shrink-0 text-primary" />
        <span>{i}</span>
      </li>
    ))}
  </ul>
);

const Blocks = ({ items }: { items: Block[] }) => (
  <ul className="grid gap-4 sm:grid-cols-2">
    {items.map((b) => (
      <li key={b.title} className="card p-5">
        <h3 className="font-bold">{b.title}</h3>
        <p className="mt-2 text-[0.9375rem] text-ink-soft">{b.body}</p>
      </li>
    ))}
  </ul>
);

/** The standard case study structure. A section without content is left out. */
function sectionsFor(c: CaseStudy) {
  const { mine, programme, delivered, summary } = c.results;
  const list: { id: string; title: string; body: ReactNode }[] = [];
  const add = (show: unknown, id: string, title: string, body: ReactNode) => show && list.push({ id, title, body });

  add(c.overview.length, "overview", "Project overview", <Prose items={c.overview} />);
  add(c.context.length, "context", "Background & context", <Prose items={c.context} />);
  add(c.problem.length, "problem", "Problem statement", <Prose items={c.problem} />);
  add(c.objectives.length, "objectives", "Objectives", <Checklist items={c.objectives} />);
  add(
    c.role.summary,
    "role",
    "My role & responsibilities",
    <div className="space-y-5">
      <p className="text-lead">{c.role.summary}</p>
      {c.role.points.length > 0 && <Checklist items={c.role.points} />}
    </div>,
  );
  add(c.approach.length, "approach", "Approach & strategy", <Blocks items={c.approach} />);
  add(
    c.solution.features.length,
    "solution",
    c.solution.flow ? "Product architecture & solution" : "Solution",
    <div className="space-y-6">
      <p className="text-lead text-ink-soft">{c.solution.intro}</p>
      {c.solution.flow && <FlowDiagram flow={c.solution.flow} />}
      <Blocks items={c.solution.features} />
      {c.solution.stack && <Tags label="Technology" items={c.solution.stack} />}
      {c.gallery.length > 0 && <Gallery shots={c.gallery} />}
    </div>,
  );
  add(
    c.execution.length,
    "execution",
    "Execution & implementation",
    <ol className="space-y-6 border-l-2 border-pale pl-6">
      {c.execution.map((e) => (
        <li key={e.title} className="relative">
          <span aria-hidden="true" className="absolute -left-[1.95rem] top-1.5 h-3 w-3 rounded-full border-2 border-bg bg-primary" />
          <h3 className="font-bold">{e.title}</h3>
          <p className="mt-1 text-ink-soft">{e.body}</p>
        </li>
      ))}
    </ol>,
  );
  add(c.challenges.length, "challenges", "Challenges & decisions", <Blocks items={c.challenges} />);
  add(
    summary || mine || programme || delivered,
    "results",
    programme || mine ? "Results & measurable impact" : "Results",
    <div className="space-y-8">
      {summary && <p className="text-lead text-ink-soft">{summary}</p>}
      {[mine, programme].map(
        (group, i) =>
          group && (
            <div key={group.heading} className={`rounded-2xl p-5 sm:p-7 ${i === 0 ? "border border-primary/20 bg-pale/50" : "card"}`}>
              <h3 className="mb-5 font-bold">{group.heading}</h3>
              <Metrics items={group.metrics} className="grid-cols-2 md:grid-cols-3" />
            </div>
          ),
      )}
      {delivered && <Checklist items={delivered} />}
    </div>,
  );
  add(c.learnings.length, "learnings", "Key learnings", <Checklist items={c.learnings} />);
  return list;
}

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join();
  useEffect(() => {
    const onScroll = () => {
      const list = key.split(",");
      const atEnd = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      const passed = list.filter((id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) < 160);
      setActive(atEnd ? list[list.length - 1] : (passed[passed.length - 1] ?? list[0]));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [key]);
  return active;
}

function Detail({ study }: { study: CaseStudy }) {
  const sections = sectionsFor(study);
  const related = study.related.map(getCaseStudy).filter((x): x is CaseStudy => !!x);
  const toc = [...sections.map(({ id, title }) => ({ id, title })), ...(related.length ? [{ id: "related", title: "Related projects" }] : [])];
  const active = useActiveSection(toc.map((t) => t.id));

  return (
    <article>
      <header className="hero-wash orbs relative overflow-hidden">
        <Ridge className="h-28 opacity-60" />
        <div className="container-page relative py-10 sm:py-14">
          <Link to="/case-studies" className="link-arrow">
            <ArrowLeft size={18} aria-hidden="true" /> Case Studies
          </Link>
          <div className="mt-4 grid items-center gap-10 lg:grid-cols-[1.05fr_1fr]">
            <div className="min-w-0">
              <div className="flex flex-wrap gap-2">
                <span className="tag">{study.tag}</span>
                <Status value={study.status} />
              </div>
              <h1 className="mt-5 text-[clamp(2rem,1.4rem+2.4vw,3.1rem)] font-extrabold leading-[1.1] tracking-tight">{study.title}</h1>
              <p className="mt-5 text-lead text-ink-soft">{study.summary}</p>
              {(study.organisation || study.period) && <p className="mt-4 text-sm font-semibold">{[study.organisation, study.period].filter(Boolean).join(" · ")}</p>}
              {study.links.length > 0 && (
                <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
                  {study.links.map((l, i) => (
                    <ExternalLink key={l.href} {...l} className={i === 0 ? "btn btn-primary" : "link-arrow"} />
                  ))}
                </div>
              )}
            </div>
            <div className="min-w-0">
              <VisualView visual={study.visual} priority />
            </div>
          </div>
          {study.cardMetrics.length > 0 && (
            <div className="glass-frozen mt-10 rounded-3xl p-5 sm:p-7">
              <h2 className="mb-4 text-sm font-bold">{study.status === "Working prototype" ? "Prototype at a glance" : "Impact at a glance"}</h2>
              <Metrics items={study.cardMetrics} />
            </div>
          )}
        </div>
      </header>

      <div className="container-page grid gap-8 py-10 sm:py-16 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
        <nav aria-label="On this page" className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <details className="glass-frozen rounded-2xl lg:hidden">
            <summary className="flex min-h-[3rem] cursor-pointer items-center px-4 font-bold">On this page</summary>
            <ol className="border-t border-line px-4 py-2">
              {toc.map((t) => (
                <li key={t.id}>
                  <Link to={`#${t.id}`} replace onClick={(e) => e.currentTarget.closest("details")?.removeAttribute("open")} className="flex min-h-[2.75rem] items-center text-sm font-medium">
                    {t.title}
                  </Link>
                </li>
              ))}
            </ol>
          </details>
          <ol className="hidden space-y-1 lg:block">
            {toc.map((t) => (
              <li key={t.id}>
                <Link
                  to={`#${t.id}`}
                  replace
                  aria-current={active === t.id ? "location" : undefined}
                  className={`block rounded-lg border-l-[3px] px-3 py-2 text-sm font-semibold transition-colors ${active === t.id ? "border-primary bg-pale text-primary-hover" : "border-transparent text-ink-soft hover:text-ink"}`}
                >
                  {t.title}
                </Link>
              </li>
            ))}
          </ol>
        </nav>

        <div className="min-w-0 max-w-3xl space-y-14 sm:space-y-20">
          {sections.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`}>
              <h2 id={`${s.id}-title`} className="mb-5 text-h3">{s.title}</h2>
              {s.body}
            </section>
          ))}
        </div>
      </div>

      {related.length > 0 && (
        <section id="related" aria-labelledby="related-title" className="bg-surface-alt">
          <div className="section container-page">
            <h2 id="related-title" className="mb-8 text-h2">Related projects</h2>
            <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug} className="min-w-0">
                  <CaseStudyCard study={{ ...r, cardMetrics: [] }} variant="tile" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
      <div className="pt-16 sm:pt-24">
        <CTASection />
      </div>
    </article>
  );
}

export default function CaseStudyDetail() {
  const { slug = "" } = useParams();
  const study = getCaseStudy(slug);
  return study ? <Detail key={slug} study={study} /> : <NotFound />;
}
