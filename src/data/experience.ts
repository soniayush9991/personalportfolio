export interface Role {
  company: string;
  role: string;
  period: string;
  location?: string;
  points: string[];
}

// Sources: published portfolio records (updated 1 Dec 2026) and the resume served on the site.
export const experience: Role[] = [
  {
    company: "Central Square Foundation",
    role: "Project Manager, Technology Transformation · State Reforms",
    period: "April 2025 – October 2026",
    location: "Madhya Pradesh, India",
    points: [
      "Owned product management and technology development for the statewide FLN monitoring platform, tracking 76 KPIs.",
      "Led an offline-first release with 3 engineers and 1 QA: app load fell from 8 minutes to 5 seconds, with a 99.75% crash-free rate.",
      "Drove monthly KPI reviews, improving review compliance from under 50% to about 90%, with most chaired by District Collectors or IAS officers.",
      "Led a 10-member team overseeing the NEP 2020 rollout in 10 districts, covering 15,000+ schools (programme funded by the Bill & Melinda Gates Foundation).",
      "Launched AI enablement on Claude Team: baselined 15 of 15 team members, sized about 91 hours a month of repetitive work across 7 workflows, set a 30-hour savings target and built a team prompt generator.",
    ],
  },
  {
    company: "Central Square Foundation",
    role: "Project Associate, State Reforms",
    period: "January 2024 – March 2025",
    location: "Madhya Pradesh, India",
    points: [
      "Redesigned the statewide education dashboard and led the dashboard and mobile app tech-stack overhaul, resolving 15+ bottlenecks.",
      "Increased monthly reporting from 50,000 to 82,000 entries.",
      "Organised a State Education Conclave with 200+ district participants, with the State Education Minister as Chief Guest.",
      "Received three CSF Awards within 12 months.",
    ],
  },
  {
    company: "Dusaan Retail Technologies",
    role: "Founders' Office · Product Management & Development",
    period: "July 2022 – January 2023",
    location: "New Delhi, India",
    points: [
      "Scaled the marketplace from 20 to 4,000+ SKUs, cutting listing time by 75% and operating costs by 30%.",
      "Launched contextual discovery (40% longer sessions) and WhatsApp upsell and cart recovery, lifting conversion by 25%.",
      "Migrated to a custom tech stack, improving page speed by 40%.",
    ],
  },
  {
    company: "Zinnov Management Consulting",
    role: "Consultant, Growth & Operations",
    period: "July 2021 – March 2022",
    location: "Bangalore, India",
    points: [
      "Supported a $20M+ roadmap for 5+ Global Capability Centres to strengthen engineering capabilities.",
      "Assessed market entry across 8 countries and identified 10 skill clusters, informing $10M+ of investment.",
    ],
  },
];

export const earlier: { title: string; period: string; detail: string }[] = [
  { title: "Founder · Innovators Den", period: "Nov 2021 – Oct 2022", detail: "Four-week social impact curriculum shaped by 120+ youth surveys." },
  { title: "Research Intern · Social Alpha", period: "Jun – Jul 2022", detail: "E-waste investment thesis across 40+ sector reports." },
  { title: "Consultant (part-time) · Impact Consulting, London", period: "Mar – Jun 2021", detail: "Sustainable funding strategy for a non-profit advisory project." },
  { title: "Research & Strategy Intern · VYAPT Consulting", period: "Apr – May 2021", detail: "Digital market landscape and B2B/B2C branding strategy." },
];

export const education = {
  degree: "B.Com (Hons.)",
  school: "Shri Ram College of Commerce, University of Delhi",
  period: "2018 – 2021",
};

export const recognition = [
  "Three CSF Awards within 12 months",
  "V.K. Bhalla Gold Medal for Financial Management, SRCC (2021)",
  "McKinsey Forward Program (2025)",
  "Foundations of Project Management, Google via Coursera (2022)",
  "Co-authored a peer-reviewed review paper, 'Working Women: Future of India' (2021)",
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Product Management", items: ["Product research", "Roadmapping", "User analysis", "A/B testing", "Funnel optimisation", "Agile delivery"] },
  { group: "AI & GenAI", items: ["LLM-powered features", "AI-assisted prototyping", "Prompt design", "AI enablement", "Make.com automation", "Lovable"] },
  { group: "Data & Analytics", items: ["Python", "Exploratory data analysis", "Forecasting", "Anomaly detection", "KPI design", "Data-quality audits"] },
  { group: "Technical Product Development", items: ["React", "TypeScript", "Supabase", "FastAPI", "Offline-first apps", "Scenario testing"] },
  { group: "Program Leadership", items: ["Team leadership", "KPI governance", "Vendor management", "State–district coordination", "Senior stakeholder advisory"] },
  { group: "Strategy & Operations", items: ["Market-entry analysis", "Growth strategy", "Marketplace operations", "Investment research", "Process redesign"] },
];

export const interests = ["Education", "AI & Technology", "Venture & Startups", "Running & Fitness", "Trekking", "Reading"];
