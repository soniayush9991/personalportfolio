import { apps } from "./apps";
import { caseStudies } from "./caseStudies";
import type { Metric } from "./types";

export const site = {
  name: "Ayush Soni",
  wordmark: "Ayush",
  url: "https://personalportfolio-peach-three.vercel.app",
  roles: ["AI Generalist", "Product Manager", "Problem Solver"],
  email: "soniayush9991@gmail.com",
  linkedin: "https://www.linkedin.com/in/ayush9991/",
  resume: "/assets/ayush-resume.pdf",
  location: "Bhopal, India",
  shortIntro: "AI Generalist and Product Manager building products and systems that turn complex problems into measurable outcomes.",
};

export const nav = [
  { to: "/", label: "Home" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/apps", label: "Apps" },
  { to: "/web-platforms", label: "Web Platforms" },
  { to: "/about", label: "About" },
];

// One headline figure per kind of work. Each links to the page that backs it up.
const prototypesBuilt = apps.length + caseStudies.filter((c) => c.organisation === "Independent product" || c.organisation === "Concept project").length;

export const impactMetrics: (Metric & { icon: "roadmap" | "growth" | "scale" | "build"; to: string })[] = [
  { icon: "roadmap", value: "$20M+", label: "Engineering roadmap supported", note: "Consulting for 5+ global capability centres", to: "/about" },
  { icon: "growth", value: "200×", label: "Marketplace catalogue growth", note: "20 to 4,000+ SKUs in e-commerce", to: "/case-studies/ecommerce-marketplace" },
  { icon: "scale", value: "4M+", label: "Students impacted", note: "Statewide public-sector platform", to: "/case-studies/shiksha-mp" },
  { icon: "build", value: String(prototypesBuilt), label: "Prototypes built", note: "AI-assisted apps and web platforms", to: "/apps" },
];

export const capabilities = [
  { icon: "product", title: "AI Product Development", body: "From problem discovery to working prototypes and shipped features, using AI to shorten the path between the two." },
  { icon: "strategy", title: "Product Strategy & Execution", body: "Research, roadmaps and delivery with cross-functional teams, vendors and senior stakeholders." },
  { icon: "automation", title: "Automation & AI Enablement", body: "Finding repetitive work, redesigning the workflow and helping teams adopt AI tools with confidence." },
  { icon: "data", title: "Data & Impact Systems", body: "Dashboards, KPI reviews and data-quality checks that turn reporting into decisions." },
] as const;
