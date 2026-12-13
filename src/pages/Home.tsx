import { ArrowRight, BarChart3, Bot, Box, LayoutDashboard, Map, Rocket, School, Smartphone, TrendingUp, Workflow, Zap } from "lucide-react";
import { Link } from "react-router-dom";
import { apps } from "@/data/apps";
import { caseStudies } from "@/data/caseStudies";
import { capabilities, impactMetrics, site } from "@/data/site";
import CTASection from "@/components/ui/CTASection";
import { BrowserFrame, PhonePair } from "@/components/ui/Devices";
import Picture from "@/components/ui/Picture";
import Reveal from "@/components/ui/Reveal";
import Ridge from "@/components/ui/Ridge";
import SectionHeader from "@/components/ui/SectionHeader";
import VisualView from "@/components/ui/VisualView";

const metricIcons = { roadmap: Map, growth: TrendingUp, scale: School, build: Rocket };
const capabilityIcons = { product: Bot, strategy: Box, automation: Workflow, data: BarChart3 };
const pillars = [
  { label: "Product Management", Icon: Box, place: "sm:right-0 sm:top-8" },
  { label: "AI & Automation", Icon: Zap, place: "sm:-left-2 sm:top-1/2" },
  { label: "Data & Analytics", Icon: BarChart3, place: "sm:right-2 sm:bottom-14" },
];

function Hero() {
  return (
    <section className="hero-wash orbs relative overflow-hidden">
      <Ridge className="h-24 sm:h-36 lg:h-52 lg:!w-[58%] lg:[mask-image:linear-gradient(to_right,transparent,black_28%)]" />
      <div className="container-page relative grid items-center gap-8 pb-10 pt-10 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:pb-16">
        <div className="min-w-0">
          <p className="inline-flex flex-wrap gap-x-1.5 rounded-2xl bg-pale px-3.5 py-2 text-xs sm:gap-x-2 sm:px-4 sm:text-[0.8125rem] font-semibold text-primary-hover sm:rounded-full">
            {site.roles.map((r, i) => (
              <span key={r} className="whitespace-nowrap">
                {i > 0 && <span aria-hidden="true" className="mr-1.5 sm:mr-2">•</span>}
                {r}
              </span>
            ))}
          </p>
          <h1 className="mt-6 max-w-2xl text-h1">
            Building AI Products &amp; Systems for{" "}
            <span className="text-primary">
              <span className="whitespace-nowrap">Real-World</span> Impact
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lead text-ink-soft">
            I design, build and scale AI-powered products, platforms and data systems that solve complex problems in education, operations and consumer experiences.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link to="/case-studies" className="btn btn-primary">
              Explore Case Studies <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/web-platforms" className="btn btn-secondary">
              View All Projects
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full min-w-0 max-w-md lg:max-w-none">
          <div aria-hidden="true" className="absolute left-1/2 top-[8%] aspect-square w-[82%] -translate-x-1/2 rounded-full bg-gradient-to-b from-pale to-pale/30" />
          <div className="relative mx-auto w-[88%] [mask-image:linear-gradient(to_bottom,black_80%,transparent)]">
            <Picture name="portrait-cutout" alt={`Portrait of ${site.name}`} sizes="(min-width: 1024px) 440px, 80vw" priority className="h-auto w-full" />
          </div>
          <ul aria-label="Focus areas" className="relative flex flex-wrap justify-center gap-2 sm:static">
            {pillars.map(({ label, Icon, place }) => (
              <li key={label} className={`glass-frozen flex items-center gap-2.5 rounded-2xl px-3.5 py-2.5 text-[0.8125rem] font-bold sm:absolute ${place}`}>
                <Icon size={18} aria-hidden="true" className="text-primary" /> {label}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Impact() {
  return (
    <section aria-labelledby="impact-title" className="container-page relative -mt-2 pt-4">
      <h2 id="impact-title" className="sr-only">Impact in numbers</h2>
      <div className="glass-frozen rounded-3xl p-5 sm:p-7">
        <ul className="grid grid-cols-2 gap-x-4 gap-y-7 lg:grid-cols-4">
          {impactMetrics.map((m) => {
            const Icon = metricIcons[m.icon];
            return (
              <li key={m.label} className="min-w-0 lg:border-l lg:border-line lg:pl-5 lg:first:border-0 lg:first:pl-0">
                <Link to={m.to} className="group flex h-full flex-col gap-x-4 rounded-xl sm:flex-row">
                  <Icon size={28} aria-hidden="true" className="mb-2 shrink-0 text-primary sm:mt-1" />
                  <span className="min-w-0">
                    <span className="block text-2xl font-extrabold tracking-tight group-hover:text-primary sm:text-3xl">{m.value}</span>
                    <span className="block text-sm font-semibold">{m.label}</span>
                    <span className="block text-xs text-ink-soft">{m.note}</span>
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
      <p className="mt-3 text-center text-xs text-ink-soft">Across consulting, e-commerce, public-sector technology and independent building. Select a figure to see the work behind it.</p>
    </section>
  );
}

export default function Home() {
  const featured = caseStudies.filter((c) => c.featured);
  const phones = apps.slice(0, 2).map((a) => (a.visual.type === "phones" ? a.visual.images[a.id === "antar-yatra" ? 1 : 0] : undefined)).filter((x) => !!x);

  return (
    <>
      <Hero />
      <Impact />

      <section className="section container-page">
        <SectionHeader title="Featured Case Studies" action={{ to: "/case-studies", label: "View all case studies" }} />
        <ul className="space-y-5">
          {featured.map((study) => (
            <li key={study.slug}>
              <Reveal>
                <article className="card card-hover group relative grid items-center gap-4 p-3 sm:p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:gap-8">
                  <div className="min-w-0 self-stretch">
                    <VisualView visual={study.visual} sizes="(min-width: 768px) 480px, 92vw" />
                  </div>
                  <div className="flex min-w-0 items-center gap-6 px-2 pb-3 md:py-3 md:pr-4">
                    <div className="min-w-0 flex-1">
                      <span className="tag">{study.tag}</span>
                      <h3 className="mt-3 text-h3">
                        <Link to={`/case-studies/${study.slug}`} className="after:absolute after:inset-0 after:rounded-card">
                          {study.title}
                        </Link>
                      </h3>
                      <p className="mt-2.5 text-ink-soft">{study.summary}</p>
                      <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3">
                        {study.cardMetrics.slice(study.slug === "shiksha-mp" ? 2 : 0, study.slug === "shiksha-mp" ? 4 : 2).map((m) => (
                          <div key={m.label} className="flex max-w-[13rem] flex-col">
                            <dt className="order-2 text-xs leading-snug text-ink-soft">
                              {m.label}
                              {m.note ? `, ${m.note}` : ""}
                            </dt>
                            <dd className="order-1 text-lg font-extrabold">{m.value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                    <span aria-hidden="true" className="hidden h-12 w-12 shrink-0 place-items-center rounded-full bg-pale text-primary transition-colors group-hover:bg-primary group-hover:text-white sm:grid">
                      <ArrowRight size={22} />
                    </span>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-surface-alt">
        <div className="section container-page">
          <SectionHeader title="Products & Platforms" description="Two ways I turn problems into products: apps people hold, and platforms teams run on." />
          <div className="grid gap-5 lg:grid-cols-2">
            {[
              { to: "/apps", Icon: Smartphone, title: "App Platforms", body: "Mobile apps and AI-powered consumer products.", cta: "Explore apps", art: <PhonePair images={phones} /> },
              {
                to: "/web-platforms",
                Icon: LayoutDashboard,
                title: "Web Platforms",
                body: "Dashboards, analytics products and enterprise tools.",
                cta: "Explore web platforms",
                art: (
                  <div className="relative w-full pb-8 pr-8">
                    <BrowserFrame image="logiintel-dash" alt="LogiIntel logistics dashboard prototype" sizes="(min-width: 1024px) 500px, 90vw" />
                    <div className="absolute bottom-0 right-0 w-[58%]">
                      <BrowserFrame image="guardian-mission" alt="Insight Guardian reliability dashboard prototype" sizes="300px" />
                    </div>
                  </div>
                ),
              },
            ].map(({ to, Icon, title, body, cta, art }) => (
              <Reveal key={to} className="h-full">
                <article className="card card-hover group relative flex h-full min-w-0 flex-col p-6 sm:p-8">
                  <Icon size={28} aria-hidden="true" className="text-primary" />
                  <h3 className="mt-4 text-h3">{title}</h3>
                  <p className="mt-2 text-ink-soft">{body}</p>
                  <div className="my-7 flex flex-1 items-center">
                    <div className="w-full">{art}</div>
                  </div>
                  <Link to={to} className="link-arrow after:absolute after:inset-0 after:rounded-card">
                    {cta} <ArrowRight size={18} aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section container-page">
        <SectionHeader title="How I Can Help" />
        <Reveal>
          <ul className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c) => {
              const Icon = capabilityIcons[c.icon];
              return (
                <li key={c.title} className="border-t border-line pt-6">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-pale text-primary">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-lg font-bold">{c.title}</h3>
                  <p className="mt-2 text-[0.9375rem] text-ink-soft">{c.body}</p>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </section>

      <CTASection />
    </>
  );
}
