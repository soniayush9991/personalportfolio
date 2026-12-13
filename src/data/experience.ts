export interface Role {
  company: string;
  role: string;
  period: string;
  location?: string;
  points: string[];
}

// Source: the resume in public/assets/ayush-resume.pdf.
export const experience: Role[] = [
  {
    company: "Central Square Foundation",
    role: "Project Manager, Technology Transformation (Product Operations)",
    period: "April 2025 – October 2026",
    location: "Madhya Pradesh, India",
    points: [
      "Owned a statewide school-monitoring platform end to end, leading a pod of 3 engineers and 1 QA. It serves 35K officers across 55 districts, 80K teachers and 4M students, with 99.75% crash-free sessions, up from 88%.",
      "Built KPI governance across 76 metrics, 20M+ academic records and 100K+ monthly qualitative observations, lifting monitoring compliance from 50% to about 90%.",
      "Launched AI enablement for a 15-member team, sizing about 91 hours a month of manual effort across 7 workflows and targeting about 30 hours returned.",
      "Used AI-assisted prototyping to stress-test KPI logic and edge cases before release, cutting iteration and UAT cycles by about 50%.",
      "Shipped an adaptive assessment ladder and a UI/UX overhaul, and led an API optimisation that cut app load time from 8 minutes to 5 seconds.",
      "Designed a school-allocation system that lifted unique school coverage from a prior-year peak of 67% to 80% in its first month live.",
    ],
  },
  {
    company: "Central Square Foundation",
    role: "Project Associate, Data Systems & Dashboard Transformation",
    period: "January 2024 – March 2025",
    location: "Madhya Pradesh, India",
    points: [
      "Redesigned the statewide analytics dashboard used by about 7,000 monthly users, growing reporting from 50K to 82K entries (+64%).",
      "Ran root-cause analysis across 15+ recurring workflow bottlenecks, improving reliability and adoption.",
      "Designed training that reached 2,000+ field officials, driving adoption across 10 districts and 15,000+ schools.",
      "Organised the first statewide education conclave, with 200+ participants representing all 55 districts.",
      "Received three organisational excellence awards within 12 months.",
    ],
  },
  {
    company: "Dusaan Retail Technologies",
    role: "Founders' Office, Product Management & Platform Operations",
    period: "July 2022 – January 2023",
    location: "New Delhi, India",
    points: [
      "Ran A/B tests across checkout flows, lifting conversion by 25%.",
      "Cut supplier onboarding from 15 days to 2, enabling marketplace scaling 200x from 20 to 4,000+ SKUs.",
      "Led migration to a redesigned tech stack, improving page load speed by 40%, and automated workflows that cut manual effort by about 30%.",
      "Turned Shopify and Google Analytics data into product and operational improvements.",
    ],
  },
  {
    company: "Zinnov Management Consulting",
    role: "Consultant, GCC Growth & Operations",
    period: "July 2021 – March 2022",
    location: "Bengaluru, India",
    points: [
      "Structured frameworks supporting a $20M+ transformation roadmap across 5+ Global Capability Centres.",
      "Led market-entry feasibility across 8 countries, identifying 10 talent-skill clusters that informed $10M+ in investment decisions.",
      "Ran a 6-week Agile sprint that accelerated delivery timelines by 20% and improved stakeholder satisfaction by 30%.",
    ],
  },
];

export const earlier: { title: string; period: string; detail: string }[] = [
  { title: "Independent venture (career break)", period: "Feb – Dec 2023", detail: "Built and ran an Amazon FBA business and explored an early-stage venture concept." },
  { title: "Founder · Innovators Den", period: "Nov 2021 – Oct 2022", detail: "Four-week social impact curriculum shaped by 120+ youth surveys." },
  { title: "Research Intern · Social Alpha", period: "May – Jun 2022", detail: "E-waste investment opportunities: market mapping, business models and sizing." },
  { title: "Consultant (part-time) · Impact Consulting, London", period: "Mar – Jun 2021", detail: "Sustainable funding strategy for a non-profit advisory project." },
  { title: "Research & Strategy Intern · VYAPT Consulting", period: "Apr – May 2021", detail: "Digital market landscape and B2B/B2C branding strategy." },
  { title: "Strategy Consulting Intern · Boston Analytics", period: "Jan – Mar 2021", detail: "NLP-driven financial intelligence: structured and validated 800+ daily investment signals." },
];

export const education = {
  degree: "B.Com (Hons.)",
  school: "Shri Ram College of Commerce, University of Delhi",
  period: "2018 – 2021",
};

export const recognition = [
  "Three organisational excellence awards within 12 months",
  "V.K. Bhalla Gold Medal for Financial Management, SRCC (2021)",
  "McKinsey Forward Program",
  "Agentic AI Generalist Program",
  "Google Project Management Foundations",
  "Design Thinking for Innovation, UVA Darden",
  "Generative AI & ChatGPT for Management Consultants, Growth School",
  "How to Research and Write Using Generative AI Tools, LinkedIn Learning",
  "SQL Foundations, Microsoft",
  "Co-authored a peer-reviewed review paper, 'Working Women: Future of India' (2021)",
];

export const skills: { group: string; items: string[] }[] = [
  { group: "Product Operations & Program Management", items: ["Roadmapping", "Backlog prioritisation", "Sprint & release planning", "User stories", "KPI governance", "Vendor management", "Change management", "Stakeholder management"] },
  { group: "AI & Automation", items: ["Generative AI", "AI-assisted prototyping", "LLM workflow validation", "Workflow automation", "AI adoption & enablement"] },
  { group: "Analytics & Tools", items: ["Power BI", "Advanced Excel", "SQL", "Product analytics", "Data-quality audits", "Dashboarding", "JIRA"] },
  { group: "Technical Product Development", items: ["React", "TypeScript", "Supabase", "Python", "FastAPI", "Offline-first apps"] },
  { group: "Consulting & Strategy", items: ["Management consulting", "Market research", "Business analysis", "Strategy & operations", "Cross-functional delivery"] },
];

export const interests = ["Education", "AI & Technology", "Venture & Startups", "Running & Fitness", "Trekking", "Reading"];
