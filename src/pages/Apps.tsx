import { Flower2, HeartPulse, Smartphone, Zap } from "lucide-react";
import AppCard from "@/components/cards/AppCard";
import CTASection from "@/components/ui/CTASection";
import { PhonePair } from "@/components/ui/Devices";
import Filters, { useCategory } from "@/components/ui/Filters";
import PageHero from "@/components/ui/PageHero";
import Reveal from "@/components/ui/Reveal";
import { appCategories, apps } from "@/data/apps";
import type { AppCategory } from "@/data/types";

const icons = { "Health & Fitness": HeartPulse, "Well-being": Flower2, Productivity: Zap, "AI Utilities": Smartphone };

export default function Apps() {
  const [active, select] = useCategory<AppCategory>(appCategories);
  const shown = apps.filter((a) => !active || a.categories.includes(active));

  return (
    <>
      <PageHero
        eyebrow="Apps"
        stacked
        title="AI-Powered Apps for"
        highlight="Everyday Problems"
        description="Consumer and utility applications combining AI, data and intuitive design to solve everyday problems."
        aside={
          <PhonePair
            priority
            images={[
              { image: "nutriora-today", alt: "Nutriora Today screen" },
              { image: "antar-welcome", alt: "Antar Yatra welcome screen" },
            ]}
          />
        }
      >
        <ul aria-label="Themes" className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
          {appCategories.map((c) => {
            const Icon = icons[c];
            return (
              <li key={c} className="flex items-center gap-2 text-sm font-semibold">
                <Icon size={20} aria-hidden="true" className="text-primary" /> {c}
              </li>
            );
          })}
        </ul>
      </PageHero>

      <section aria-label="Apps" className="container-page pb-16 pt-10 sm:pb-24">
        <Filters allLabel="All Apps" options={appCategories} active={active} onSelect={select} count={shown.length} noun="apps" />
        <p className="mt-4 text-sm text-ink-soft">Everything here is a prototype that I am building or experimenting with. Data shown inside screens is sample data.</p>
        <div className="mt-8 space-y-6">
          {shown.map((app, i) => (
            <Reveal key={app.id}>
              <AppCard app={app} flip={i % 2 === 1} />
            </Reveal>
          ))}
        </div>
      </section>
      <CTASection />
    </>
  );
}
