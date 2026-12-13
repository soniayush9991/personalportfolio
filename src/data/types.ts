export type CaseCategory = "Education" | "Operations" | "Product & Growth" | "AI & Automation";
export type AppCategory = "Health & Fitness" | "Well-being" | "Productivity" | "AI Utilities";
export type PlatformCategory = "Dashboards" | "Enterprise Tools" | "Analytics Platforms";

/** Be strict: this is shown to visitors on every card. */
export type Status = "In production" | "Past role" | "Working prototype" | "Redesign prototype";

export interface Metric {
  value: string;
  label: string;
  /** Comparison basis or caveat, shown under the label. */
  note?: string;
}

export interface Link {
  label: string;
  href: string;
}

export interface Shot {
  /** File name (without extension) in assets-src/ */
  image: string;
  alt: string;
  caption: string;
}

export interface Flow {
  title: string;
  caption: string;
  stages: { title: string; items: string[] }[];
}

export type Visual =
  | { type: "browser"; image: string; alt: string; note: string }
  | { type: "phones"; images: { image: string; alt: string }[]; note: string }
  | { type: "schematic"; title: string; steps: string[]; note: string };

export interface Block {
  title: string;
  body: string;
}

/**
 * One case study = one object. Any section left empty is simply not rendered,
 * so never fill a gap with guesswork. List the gap in CONTENT_TODO.md instead.
 */
export interface CaseStudy {
  slug: string;
  title: string;
  categories: CaseCategory[];
  tag: string;
  summary: string;
  status: Status;
  featured: boolean;
  organisation?: string;
  period?: string;
  cardMetrics: Metric[];
  visual: Visual;
  links: Link[];
  overview: string[];
  context: string[];
  problem: string[];
  objectives: string[];
  role: { summary: string; points: string[] };
  approach: Block[];
  solution: { intro: string; features: Block[]; flow?: Flow; stack?: string[] };
  execution: Block[];
  challenges: Block[];
  results: {
    summary?: string;
    mine?: { heading: string; metrics: Metric[] };
    programme?: { heading: string; metrics: Metric[] };
    delivered?: string[];
  };
  learnings: string[];
  gallery: Shot[];
  related: string[];
}

export interface App {
  id: string;
  name: string;
  tagline: string;
  description: string;
  categories: AppCategory[];
  status: Status;
  features: string[];
  stack: string[];
  visual: Visual;
  link?: Link;
  caseStudy?: string;
  note?: string;
  /** Optional deeper look shown under the card. */
  deepDives?: {
    title: string;
    steps?: Block[];
    modesTitle?: string;
    modes?: Block[];
    screens: Shot[];
    caption?: string;
  }[];
}

export interface Platform {
  id: string;
  name: string;
  subtitle?: string;
  tag: string;
  description: string;
  categories: PlatformCategory[];
  status: Status;
  highlights: string[];
  metrics: Metric[];
  visual: Visual;
  link?: Link;
  caseStudy: string;
}
