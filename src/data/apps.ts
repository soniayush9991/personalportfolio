import type { App } from "./types";

export const appCategories = ["Health & Fitness", "Well-being", "Productivity", "AI Utilities"] as const;

export const apps: App[] = [
  {
    id: "nutriora",
    name: "Nutriora",
    tagline: "Good food, tracked simply: an India-focused nutrition diary.",
    description: "Log Indian and international foods by search, photo, voice or pack label, check every AI suggestion before it is saved, and follow goals and trends. A grocery agent, running in a sandbox, restocks household staples within your rules.",
    categories: ["Health & Fitness", "AI Utilities"],
    status: "Working prototype",
    features: ["Indian and international food logging", "Photo, voice and label logging", "Goals, history and trends", "Grocery agent (sandbox)", "Homemade recipes", "Diet planner", "Lab-report upload"],
    stack: ["React", "TypeScript", "Vite", "Claude API", "Vercel", "Redis"],
    visual: { type: "phones", images: [{ image: "nutriora-today", alt: "Nutriora Today screen with calorie progress, macronutrients and micronutrients" }, { image: "nutriora-agent", alt: "Nutriora grocery agent with a morning briefing, autonomy setting and items waiting for approval" }], note: "Prototype screens with a made-up account" },
    note: "Indian dish data from the Indian Nutrient Databank (INDB), CC BY 4.0. Not medical or dietary advice.",
    deepDives: [
      {
        title: "Food logging",
        screens: [
          { image: "nutriora-search", alt: "Nutriora food search showing Indian dishes with calories per serving", caption: "Search Indian dishes" },
          { image: "nutriora-scan", alt: "Nutriora meal photo screen", caption: "Meal photo, reviewed before saving" },
          { image: "nutriora-trends", alt: "Nutriora history and trends with calorie intake chart", caption: "History and trends" },
        ],
      },
      {
        title: "The grocery agent",
        steps: [
          { title: "Learn the pace", body: "Predicts when each staple will run out, and adjusts when you say it ran out." },
          { title: "Compare stores", body: "Scores freshness, price, delivery and carbon, and splits the basket when that helps." },
          { title: "Respect the rules", body: "Diet rules are never broken. Budgets, order caps and a frozen card always win." },
          { title: "Ask when unsure", body: "New foods, and anything under 92% confidence, wait for approval." },
          { title: "Follow through", body: "Tracks the order and refunds late or missing items." },
        ],
        modesTitle: "Autonomy you choose",
        modes: [
          { title: "Supervised · 30%", body: "It prepares baskets and suggests swaps. You approve every order." },
          { title: "Semi-autonomous · 70% (default)", body: "Routine staples under your limit order themselves. New, swapped or pricier items ask first." },
          { title: "Full autopilot · 100%", body: "Handles weekly groceries within budget and diet rules. New foods still ask." },
        ],
        screens: [
          { image: "nutriora-autonomy", alt: "Grocery agent setup with three autonomy levels and a weekly budget", caption: "Set the autonomy level" },
          { image: "nutriora-approval", alt: "Approval sheet comparing store options for milk and curd", caption: "Approve with alternatives" },
          { image: "nutriora-tracking", alt: "Order tracking with cold-chain readings and delivery timeline", caption: "Order tracking" },
        ],
        caption: "Sandbox: stores, prices and the virtual card are simulated. No real orders are placed and no money moves.",
      },
    ],
  },
  {
    id: "antar-yatra",
    name: "Antar Yatra",
    tagline: "A dhyan companion inspired by ancient Indian practices.",
    description: "Guided practices drawing on the Vijñāna Bhairava Tantra, the Yoga Sūtras and modern grounding, with a suggestion matched to how you are arriving.",
    categories: ["Well-being"],
    status: "Working prototype",
    features: ["Guided meditation", "Breath and mindfulness practices", "State-based suggestions", "Self-paced journeys"],
    stack: ["React", "TypeScript", "TanStack Start", "Tailwind CSS"],
    visual: { type: "phones", images: [{ image: "antar-welcome", alt: "Antar Yatra welcome screen over a temple landscape" }, { image: "antar-home", alt: "Antar Yatra home screen with today's practice" }], note: "Prototype screens" },
    link: { label: "View prototype", href: "https://antar-yatra-mind.lovable.app/" },
    note: "A contemplative companion, not therapy or diagnosis. Source adaptations are pending editorial review.",
  },
  {
    id: "field-mentor",
    name: "Field Mentor",
    tagline: "An offline-first school visit app, redesigned for rural mentors.",
    description: "A Hindi-first redesign of the mentor visit flow: classroom observation, spot assessment and a shareable visit report, built to survive patchy networks.",
    categories: ["Productivity"],
    status: "Redesign prototype",
    features: ["Offline-first drafts", "Hindi-first interface", "Guided spot assessments", "Visit report cards"],
    stack: ["React", "TypeScript", "TanStack Start", "Tailwind CSS"],
    visual: { type: "phones", images: [{ image: "mentor-splash", alt: "Field Mentor splash screen with an open-book logo and school illustration" }], note: "Prototype with demo data" },
    link: { label: "View prototype", href: "https://visitflow-offline-buddy.lovable.app" },
    caseStudy: "shiksha-mp",
  },
  {
    id: "promptforge",
    name: "PromptForge",
    tagline: "Rough idea in, reviewed production prompt out.",
    description: "Picks a prompting structure, asks only the questions it needs, then reviews and repairs the draft before you use it.",
    categories: ["AI Utilities", "Productivity"],
    status: "Working prototype",
    features: ["Guided prompt builder", "Templates and library", "Prompting frameworks", "Prompt review"],
    stack: ["React", "TanStack Start", "Supabase", "Lovable"],
    visual: { type: "browser", image: "promptforge", alt: "PromptForge prompt builder with a live preview of the structured prompt", note: "Prototype web app" },
    link: { label: "View prototype", href: "https://promptforge12.lovable.app/" },
  },
];
