import type { Metric } from "./types";

export const site = {
  name: "Ayush Soni",
  wordmark: "Ayush",
  url: "https://soniayush.lovable.app",
  roles: ["AI Generalist", "Product Manager", "Problem Solver"],
  email: "soniayush9991@gmail.com",
  linkedin: "https://www.linkedin.com/in/ayush9991/",
  resume: "/assets/ayush-resume.pdf",
  location: "New Delhi, India",
  shortIntro: "AI Generalist and Product Manager building products and systems that turn complex problems into measurable outcomes.",
};

export const nav = [
  { to: "/", label: "Home" },
  { to: "/case-studies", label: "Case Studies" },
  { to: "/apps", label: "Apps" },
  { to: "/web-platforms", label: "Web Platforms" },
  { to: "/about", label: "About" },
];

export const impactMetrics: (Metric & { icon: "users" | "school" | "chart" | "target" })[] = [
  { icon: "users", value: "7,000+", label: "Stakeholders" },
  { icon: "school", value: "85,000+", label: "Schools reached" },
  { icon: "chart", value: "250,000+", label: "Monthly spot assessments" },
  { icon: "target", value: "72%", label: "Unique school coverage in Q2", note: "vs. 53% previous annual average" },
];

export const capabilities = [
  { icon: "product", title: "AI Product Development", body: "From problem discovery to working prototypes and shipped features, using AI to shorten the path between the two." },
  { icon: "strategy", title: "Product Strategy & Execution", body: "Research, roadmaps and delivery with cross-functional teams, vendors and senior stakeholders." },
  { icon: "automation", title: "Automation & AI Enablement", body: "Finding repetitive work, redesigning the workflow and helping teams adopt AI tools with confidence." },
  { icon: "data", title: "Data & Impact Systems", body: "Dashboards, KPI reviews and data-quality checks that turn reporting into decisions." },
] as const;
