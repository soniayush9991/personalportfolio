import CaseStudyCard from "@/components/cards/CaseStudyCard";
import CTASection from "@/components/ui/CTASection";
import ExternalLink from "@/components/ui/ExternalLink";
import Filters, { useCategory } from "@/components/ui/Filters";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import SectionHeader from "@/components/ui/SectionHeader";
import { briefs, caseCategories, caseStudies } from "@/data/caseStudies";
import type { CaseCategory } from "@/data/types";

export default function CaseStudies() {
  const [active, select] = useCategory<CaseCategory>(caseCategories);
  const match = (x: { categories: CaseCategory[] }) => !active || x.categories.includes(active);
  const featured = caseStudies.filter((c) => c.featured && match(c));
  const more = caseStudies.filter((c) => !c.featured && match(c));
  const small = briefs.filter(match);

  return (
    <>
      <PageHero eyebrow="Case Studies" title="From Complex Problems to" highlight="Scalable Solutions" description="A collection of product, data and AI projects with real-world impact across education, operations and consumer products.">
        <div className="mt-8">
          <Filters allLabel="All Projects" options={caseCategories} active={active} onSelect={select} count={featured.length + more.length + small.length} noun="projects" />
        </div>
      </PageHero>

      {featured.length > 0 && (
        <section aria-label="Featured case studies" className="container-page space-y-6 py-10 sm:py-14">
          {featured.map((c) => (
            <Reveal key={c.slug}>
              <CaseStudyCard study={c} heading="h2" />
            </Reveal>
          ))}
        </section>
      )}

      {more.length > 0 && (
        <section className="container-page py-10 sm:py-14">
          <SectionHeader title="More case studies" description="Independent products and prototypes." />
          <ul className="grid gap-5 md:grid-cols-2">
            {more.map((c) => (
              <li key={c.slug} className="min-w-0">
                <Reveal className="h-full">
                  <CaseStudyCard study={c} variant="tile" />
                </Reveal>
              </li>
            ))}
          </ul>
        </section>
      )}

      {small.length > 0 && (
        <section className="container-page pb-16 pt-6 sm:pb-24">
          <SectionHeader title="Analyses & experiments" description="Shorter data studies and automations. Recommendations here are analytical, not implemented results." />
          <ul className="grid gap-x-10 md:grid-cols-2">
            {small.map((b) => (
              <li key={b.title} className="border-t border-line py-5">
                <h3 className="text-lg font-bold">{b.title}</h3>
                <p className="mt-1.5 text-[0.9375rem] text-ink-soft">{b.summary}</p>
                <ExternalLink href={b.href} label={b.linkLabel} context={b.title} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <CTASection />
    </>
  );
}
