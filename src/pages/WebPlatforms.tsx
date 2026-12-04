import PlatformCard from "@/components/cards/PlatformCard";
import CTASection from "@/components/ui/CTASection";
import { BrowserFrame } from "@/components/ui/Devices";
import Filters, { useCategory } from "@/components/ui/Filters";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { platformCategories, platforms } from "@/data/platforms";
import type { PlatformCategory } from "@/data/types";

export default function WebPlatforms() {
  const [active, select] = useCategory<PlatformCategory>(platformCategories);
  const shown = platforms.filter((p) => !active || p.categories.includes(active));

  return (
    <>
      <PageHero
        eyebrow="Web Platforms"
        stacked
        title="Powerful Web Platforms for"
        highlight="Real-World Impact"
        description="Scalable web solutions, intelligent dashboards and enterprise platforms that turn insights into action."
        aside={
          <figure>
            <BrowserFrame priority image="logiintel-dash" alt="LogiIntel logistics intelligence dashboard prototype" sizes="(min-width: 1024px) 560px, 92vw" />
            <div aria-hidden="true" className="mx-auto h-3 w-[106%] max-w-[106%] -translate-x-[3%] rounded-b-2xl bg-gradient-to-b from-slate-300 to-slate-400" />
            <figcaption className="mt-4 text-center text-xs font-medium text-ink-soft">LogiIntel prototype running on its demo dataset</figcaption>
          </figure>
        }
      />
      <section aria-label="Platforms" className="container-page pb-16 pt-10 sm:pb-24">
        <Filters allLabel="All Platforms" options={platformCategories} active={active} onSelect={select} count={shown.length} noun="platforms" />
        <div className="mt-8 space-y-6">
          {shown.map((p, i) => (
            <Reveal key={p.id}>
              <PlatformCard platform={p} flip={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </section>
      <CTASection title="Let's Build What's Next." body="Explore my work and approach, or get in touch about a collaboration." />
    </>
  );
}
