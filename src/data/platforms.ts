import { getCaseStudy } from "./caseStudies";
import type { Platform, PlatformCategory } from "./types";

export const platformCategories = ["Dashboards", "Enterprise Tools", "Analytics Platforms"] as const;

type Entry = { slug: string; name: string; subtitle?: string; categories: PlatformCategory[]; description?: string; highlights: string[] };

// Platforms reuse the facts (visual, status, metrics) from their case study, so each is written once.
const entries: Entry[] = [
  { slug: "shiksha-mp", name: "Shiksha MP", subtitle: "Digital FLN Monitoring Ecosystem", categories: ["Dashboards", "Enterprise Tools"], highlights: ["Monitoring dashboards", "District performance", "School allocation", "Spot assessments", "KPI reviews", "Data quality & governance"] },
  { slug: "logiintel", name: "Logistics Intelligence Platform", subtitle: "LogiIntel", categories: ["Dashboards", "Analytics Platforms"], highlights: ["Operational monitoring", "Shipment visibility", "Supply chain analytics", "Anomaly alerts"] },
  { slug: "ecommerce-marketplace", name: "E-commerce Marketplace", subtitle: "Dusaan Retail Technologies", categories: ["Enterprise Tools"], highlights: ["Product discovery", "Marketplace workflows", "Product management", "Consumer experience"] },
  { slug: "insight-guardian", name: "Insight Guardian", subtitle: "Autonomous Reliability Platform", categories: ["Dashboards", "Enterprise Tools"], highlights: ["Live signals", "Root cause analysis", "Incident trends", "Recommended actions", "Anomaly detection"] },
  { slug: "gridintel", name: "GridIntel", subtitle: "EV Charging Grid Intelligence", categories: ["Dashboards", "Analytics Platforms"], highlights: ["Demand monitoring", "Grid health", "Sustainability metrics", "Severity alerts"] },
  { slug: "tenura", name: "Tenura", subtitle: "SaaS Analytics Dashboard", categories: ["Analytics Platforms", "Dashboards"], highlights: ["Revenue metrics", "Forecasting", "Cohort retention", "Account risk"] },
  { slug: "grant-opportunity-finder", name: "Opportunity Finder", subtitle: "Funding opportunity triage", categories: ["Enterprise Tools"], highlights: ["Relevance ranking", "Filters", "Deadline status"] },
];

export const platforms: Platform[] = entries.map((e) => {
  const c = getCaseStudy(e.slug)!;
  return {
    id: e.slug,
    name: e.name,
    subtitle: e.subtitle,
    tag: c.tag,
    description: e.description ?? c.summary,
    categories: e.categories,
    status: c.status,
    highlights: e.highlights,
    metrics: c.cardMetrics.slice(0, 3),
    visual: c.visual,
    link: c.links.find((l) => l.label.startsWith("Open")),
    caseStudy: c.slug,
  };
});
