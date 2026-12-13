# Lovable prompt: Ayush Soni portfolio redesign

How to use: send **Part A**, wait for it to finish, then **Part B**, then **Part C**. Splitting it keeps each build focused.
Attach to Part A: your 5 reference images, and from `portfolio/assets-src/` the files `portrait-cutout.png`, `portrait.png` and the product screenshots (Lovable needs to receive them as uploads; it cannot read your local folder).
Before sending, read `CONTENT_TODO.md`. The facts below follow it.

---

## PART A — Foundation: design system, glass, header and footer

You are redesigning my existing portfolio (this project) into a premium, minimal, product-led site for **Ayush Soni, AI Generalist | Product Manager | Problem Solver**. The attached reference images define the look. Match their layout, colour, type hierarchy and whitespace, but use good judgement rather than copying literally.

### Keep what exists
- Keep Vite, React, TypeScript, Tailwind and shadcn/ui, Supabase, the `/auth` and `/admin` routes and the analytics edge function. Do not remove or break them.
- Use `react-router-dom` (already installed). Routes: `/`, `/case-studies`, `/case-studies/:slug`, `/apps`, `/web-platforms`, `/about`, `/contact`, and a 404.
- Put the new public content in typed local data files under `src/data/` (one object per project). Do not add database tables for it.
- Use one font family: **Plus Jakarta Sans** (`@fontsource-variable/plus-jakarta-sans`, self-hosted). Use Lucide icons only.

### Design tokens
Add these to `tailwind.config.ts` (extend colors) and use them everywhere. White and off-white dominate. Blue is for actions and emphasis only. Do not add other dominant colours. Remove the current dark-mode toggle; this is a light-only design.

| Token | Hex | Use |
|---|---|---|
| primary | #2563EB | CTAs, links, highlights |
| primary-hover | #1D4ED8 | hover, and blue text on pale blue (better contrast) |
| bg | #FAFAFC | page background |
| surface | #FFFFFF | cards |
| surface-alt | #F1F5F9 | alternate sections |
| pale | #E8EEFF | icon backgrounds, tags, soft highlights |
| ink | #0F172A | headings and body text |
| ink-muted | #64748B | supporting text on white or bg |
| ink-soft | #475569 | supporting text on surface-alt and pale |
| navy | #1E293B | footer |
| line | #E2E8F0 | hairline borders |

Type scale (use `clamp`): h1 `clamp(2.25rem, 1.35rem + 3.4vw, 3.75rem)`, weight 800, line-height 1.08, letter-spacing -0.03em. h2 `clamp(1.65rem, 1.25rem + 1.5vw, 2.5rem)`, 800. h3 `clamp(1.3rem, 1.15rem + 0.6vw, 1.75rem)`, 750. Lead text `clamp(1.025rem, 0.98rem + 0.2vw, 1.175rem)`, line-height 1.65. Use `text-wrap: balance` on headings and `pretty` on paragraphs. Page container: max-width 76rem, horizontal padding 1.25rem (2rem from `sm`). Sections: `py-16 sm:py-24`. Card radius 1.25rem. Card shadow: `0 1px 2px rgb(15 23 42/.04), 0 8px 28px -14px rgb(15 23 42/.12)`.

### Frosted glass and frozen glass (the signature effect)
There are two glass tiers plus a coloured backdrop that makes the blur visible. Glass over a flat off-white background looks like nothing, so every glass surface sits over soft blue colour.

Add this to `src/index.css` inside `@layer components`:

```css
/* Tier 1: frosted glass. Navigation and light surfaces. Solid by default, translucent where blur is supported. */
.glass { background: rgb(255 255 255 / 0.96); border: 1px solid rgb(226 232 240 / 0.8); }
@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .glass {
    background: rgb(255 255 255 / 0.72);
    border-color: rgb(255 255 255 / 0.85);
    -webkit-backdrop-filter: blur(16px) saturate(160%);
    backdrop-filter: blur(16px) saturate(160%);
  }
}

/* Tier 2: frozen glass. Heavier blur, fine frost grain, bright top edge, inner highlight. */
.glass-frozen, .glass-frozen-dark { position: relative; isolation: isolate; }
.glass-frozen {
  background: rgb(255 255 255 / 0.97);
  border: 1px solid rgb(255 255 255 / 0.95);
  box-shadow: inset 0 1px 0 #fff, inset 0 -1px 0 rgb(148 163 184 / 0.14),
              0 1px 2px rgb(15 23 42 / 0.04), 0 20px 44px -22px rgb(37 99 235 / 0.30);
}
.glass-frozen-dark {
  background: rgb(15 23 42 / 0.88);
  border: 1px solid rgb(255 255 255 / 0.14);
  box-shadow: inset 0 1px 0 rgb(255 255 255 / 0.22), inset 0 -1px 0 rgb(255 255 255 / 0.04),
              0 28px 60px -28px rgb(0 0 0 / 0.6);
}
.glass-frozen::before, .glass-frozen-dark::before, .glass-frozen::after, .glass-frozen-dark::after {
  content: ""; position: absolute; inset: 0; border-radius: inherit; pointer-events: none; z-index: -1;
}
.glass-frozen::before, .glass-frozen-dark::before { /* frost grain */
  opacity: 0.07;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 .1 0 0 0 0 .15 0 0 0 0 .3 0 0 0 .9 0'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E");
}
.glass-frozen-dark::before { opacity: 0.12; filter: invert(1); }
.glass-frozen::after { background: linear-gradient(180deg, rgb(255 255 255 / 0.6), transparent 45%); opacity: 0.55; } /* top sheen */
.glass-frozen-dark::after { background: linear-gradient(180deg, rgb(255 255 255 / 0.14), transparent 40%); }
@supports ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .glass-frozen {
    background: linear-gradient(135deg, rgb(255 255 255 / 0.80), rgb(255 255 255 / 0.58));
    -webkit-backdrop-filter: blur(26px) saturate(190%); backdrop-filter: blur(26px) saturate(190%);
  }
  .glass-frozen-dark {
    background: linear-gradient(135deg, rgb(30 41 59 / 0.62), rgb(15 23 42 / 0.45));
    -webkit-backdrop-filter: blur(26px) saturate(160%); backdrop-filter: blur(26px) saturate(160%);
  }
  @media (max-width: 640px) { /* cheaper blur on phones */
    .glass-frozen, .glass-frozen-dark { -webkit-backdrop-filter: blur(14px) saturate(160%); backdrop-filter: blur(14px) saturate(160%); }
  }
}
@media (prefers-reduced-transparency: reduce) {
  .glass { background: #fff; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .glass-frozen { background: #fff; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .glass-frozen-dark { background: #0F172A; -webkit-backdrop-filter: none; backdrop-filter: none; }
  .glass-frozen::before, .glass-frozen-dark::before, .glass-frozen::after, .glass-frozen-dark::after { display: none; }
}

/* Soft colour behind glass so the blur has something to refract. Decorative only. */
.orbs { position: relative; isolation: isolate; }
.orbs::before, .orbs::after { content: ""; position: absolute; z-index: -1; border-radius: 9999px; filter: blur(56px); pointer-events: none; }
.orbs::before { width: 26rem; height: 26rem; right: -6rem; top: -8rem; background: rgb(37 99 235 / 0.22); }
.orbs::after  { width: 20rem; height: 20rem; left: 8%; bottom: -9rem; background: rgb(96 165 250 / 0.26); }
.orbs-dark::before { background: rgb(37 99 235 / 0.55); }
.orbs-dark::after  { background: rgb(56 189 248 / 0.28); }
.orbs-soft { position: relative; isolation: isolate; overflow: hidden; } /* small version for product panels */
.orbs-soft::before, .orbs-soft::after { content: ""; position: absolute; z-index: -1; border-radius: 9999px; filter: blur(36px); pointer-events: none; }
.orbs-soft::before { width: 12rem; height: 12rem; right: -3rem; top: -3rem; background: rgb(37 99 235 / 0.28); }
.orbs-soft::after  { width: 10rem; height: 10rem; left: -2rem; bottom: -3rem; background: rgb(125 211 252 / 0.5); }

.hero-wash {
  isolation: isolate;
  background:
    radial-gradient(60rem 32rem at 85% 10%, rgb(37 99 235 / 0.10), transparent 65%),
    radial-gradient(40rem 24rem at 5% 0%, rgb(232 238 255 / 0.9), transparent 70%);
}
```

**Where each tier goes** (this is deliberate; do not put glass on everything):
- `.glass` + blur on its own absolutely positioned layer: the sticky header. The blur must live on a separate `aria-hidden` child layer (`absolute inset-0`), never on the `<header>` itself, otherwise the fixed mobile menu panel gets trapped. Add a soft shadow once the page scrolls more than 8px.
- `.glass-frozen`: the home impact-metrics bar, the three hero capability chips, every category filter bar, the case-study "Impact at a glance" panel, the mobile "On this page" menu, the mobile navigation panel, and the browser-window bezel around product screenshots.
- `.glass-frozen-dark`: the content pane inside the final call-to-action block, which sits on a navy block with `.orbs .orbs-dark` glow and the mountain ridge below it.
- `.orbs` on every hero section (`hero-wash orbs relative overflow-hidden`). `.orbs-soft` on the pale gradient panel that holds each product visual.
- Never use glass for body text blocks, tables or long paragraphs. Keep text contrast at least 4.5:1. Do not put more than about eight frozen surfaces on one screen.

### Header and footer
- Header: sticky, height 4.5rem. Wordmark "Ayush" (800 weight, 1.5rem). Links: Home, Case Studies, Apps, Web Platforms, About, plus a primary button "Get in Touch" linking to `/contact`. The active link is blue with a 3px rounded underline that scales in from the left. On screens below 1024px show a 44px menu button (`aria-expanded`, `aria-controls`). The open panel is a `.glass-frozen` sheet under the header; Escape closes it, focus returns to the button, the page behind gets `inert`, and the page does not scroll while it is open.
- A "Skip to content" link appears on focus. `<main id="main" tabindex="-1">` receives focus after each route change, and the page scrolls to the top (also on the next animation frame, because late-loading images can nudge it a few pixels).
- Footer: `bg-navy`, short intro, quick links, email, and three 44px icon buttons (email, LinkedIn, resume download). Copyright year in a `<span suppressHydrationWarning>`.

---

## PART B — Pages

### Shared components
- **PageHero**: pale `hero-wash orbs` band with a quiet **mountain ridge** at the bottom (see Ridge below), an eyebrow tag, an h1 where the highlighted phrase is blue (optionally on its own line), a lead paragraph, and an optional right-hand visual. Hyphenated words in the highlight must not break across lines (wrap each word in `whitespace-nowrap`).
- **Ridge**: one decorative SVG per band, absolutely positioned at the bottom, `aria-hidden`, `preserveAspectRatio="none"`. Two layers, light tone `#DCE6FF` behind and `#EDF2FF` in front (dark tone `#2A3A57` and `#16213A`). Back path `M0 220V170l110-48 60 26 120-96 52 40 46-20 96 82 108-34 94 40 130-118 38 30 40-52 62 70 70 24 84-44 90 60v110z`, front path `M0 220v-24l150-40 90 28 130-52 110 58 140-26 100 30 150-60 90 38 110-30 130 50v28z`, viewBox `0 0 1200 220`. On desktop restrict it to the right 55-60% of the hero with a left-to-right fade mask (`mask-image: linear-gradient(to right, transparent, black 30%)`) so it never sits behind text.
- **Cards**: white, 1px `line/80` border, card shadow. Hover: lift 2px, blue border tint, blue-tinted shadow `0 2px 4px rgb(15 23 42/.05), 0 20px 44px -18px rgb(37 99 235/.28)`. The whole card is clickable using a stretched link on the heading (`after:absolute after:inset-0`), and keyboard focus is visible.
- **Visual panel** (`VisualView`): a rounded-2xl panel with a pale-to-slate gradient and `.orbs-soft`, containing either (a) a browser-window frame (three grey dots, 16:10 screenshot, `object-top`) built on `.glass-frozen`, (b) one or two phone frames (dark bezel, 390:844, the second phone 20px behind and lower), or (c) the **loop diagram** for projects with no screenshot. Always add a caption saying what it is, for example "Prototype running on its demo dataset" or "Illustrative diagram".
- **Loop diagram**: a container-query component so it adapts to its card and not the viewport.
  ```css
  .loop-box { container-type: inline-size; width: 100%; max-width: 28rem; margin-inline: auto; }
  .loop { padding-block: .5rem; }
  .loop svg { display: none; }
  .loop-title { margin-bottom: .875rem; text-align: center; font-weight: 800; font-size: .9375rem; line-height: 1.3; }
  .loop ol { display: flex; flex-wrap: wrap; justify-content: center; gap: .5rem; }
  @container (min-width: 23rem) {
    .loop { position: relative; aspect-ratio: 4/3; padding: 0; }
    .loop svg { display: block; position: absolute; inset: 0; width: 100%; height: 100%; }
    .loop-title { position: absolute; left: 50%; top: 53%; width: 34%; margin: 0; transform: translate(-50%,-50%); font-size: 1.05rem; }
    .loop ol { display: block; }
    .loop li { position: absolute; max-width: 50%; }
    .loop li:nth-child(1) { left: 50%; top: 0; transform: translateX(-50%); white-space: nowrap; max-width: none; }
    .loop li:nth-child(2) { right: 0; top: 29%; }
    .loop li:nth-child(3) { right: 3%; bottom: 2%; }
    .loop li:nth-child(4) { left: 3%; bottom: 2%; }
    .loop li:nth-child(5) { left: 0; top: 29%; }
  }
  ```
  The SVG (viewBox `0 0 400 300`) is a dashed ellipse (`cx 200 cy 158 rx 142 ry 122`, stroke `#2563EB` at 35%) and a soft white inner ellipse (`rx 96 ry 80`). Each step is a numbered pill: a 24px blue rounded square with the number, plus a label, on `.glass` with a white 90% background.
- **Filters**: a `.glass-frozen` pill bar of buttons with `aria-pressed`; the active one is solid blue. Horizontally scrollable on phones (never page-level overflow). The selected category is mirrored in `?category=` so a filtered view can be shared, and an `aria-live` status line announces the result count. Initial render must be unfiltered to match prerendered HTML.
- **Metrics**: label, value and optional note in a list (not a `dl` with wrapper divs). Values are large 800-weight numbers.
- **Reveal**: elements fade and rise 18px as they enter the viewport. Only elements that start below the fold are hidden; everything above the fold is visible immediately, and content is visible without JavaScript. Disabled under `prefers-reduced-motion`.
- **Gallery**: thumbnails open a native `<dialog>` lightbox with Previous/Next buttons, arrow keys, Escape and click-outside to close, and a caption.
- **Status chip**: outline chip with a small dot. Allowed values: "In production", "Past role", "Working prototype", "Redesign prototype". Never present a prototype as a launched product.

### Home (`/`)
1. **Hero** (two columns on desktop, stacked on mobile): small pale pill "AI Generalist • Product Manager • Problem Solver"; h1 "Building AI Products & Systems for **Real-World Impact**"; paragraph "I design, build and scale AI-powered products, platforms and data systems that solve complex problems in education, operations and consumer experiences."; primary button "Explore Case Studies →" (to `/case-studies`) and secondary "View All Projects" (to `/web-platforms`). On the right: the attached **transparent cut-out portrait** over a pale-blue circle (82% width, centred), faded to transparent at the bottom with `mask-image: linear-gradient(to bottom, black 80%, transparent)`. Three `.glass-frozen` chips (icon + label): Product Management (top right), AI & Automation (left, middle), Data & Analytics (bottom right). On mobile the chips become a centred wrapped row under the portrait, and the portrait is placed after the buttons.
2. **Impact bar** (`.glass-frozen`, rounded-3xl) overlapping the hero's bottom edge, one figure per kind of work, each a link: $20M+ Engineering roadmap supported (consulting for 5+ global capability centres → `/about`); 200× Marketplace catalogue growth (20 to 4,000+ SKUs → the marketplace case study); 4M+ Students impacted (statewide public-sector platform → Shiksha MP); 9 Prototypes built (AI-assisted apps and web platforms → `/apps`). 2×2 grid on mobile, 4 columns with hairline dividers from `lg`. Under it: "Across consulting, e-commerce, public-sector technology and independent building. Select a figure to see the work behind it."
3. **Featured Case Studies**: heading with a "View all case studies →" link. Three horizontal cards (visual left, text right, circular arrow button at the far right that fills blue on hover): Shiksha MP, Logistics Intelligence Platform, E-commerce Marketplace. Each has a tag, title, summary and two metrics.
4. **Products & Platforms** on a `surface-alt` band: two large cards, "App Platforms" (two overlapping phone mockups) and "Web Platforms" (two overlapping browser mockups), each with a link.
5. **How I Can Help**: four columns separated by a top hairline, each with a 48px pale icon tile: AI Product Development; Product Strategy & Execution; Automation & AI Enablement; Data & Impact Systems.
6. **CTA block**: rounded-3xl navy block with `.orbs .orbs-dark`, the dark ridge at the bottom, and a centred `.glass-frozen-dark` pane (max-width 48rem) holding "Let's Build Something Impactful Together.", one line of text and a "Get in Touch →" button.

### Case Studies (`/case-studies`)
- PageHero: eyebrow "Case Studies", h1 "From Complex Problems to **Scalable Solutions**", paragraph "A collection of product, data and AI projects with real-world impact across education, operations and consumer products." Filter bar inside the hero: All Projects, Education, Operations, Product & Growth, AI & Automation. A project can belong to several categories.
- **Featured** (large row cards, visual left): Shiksha MP, Logistics Intelligence Platform, E-commerce Marketplace, each with a 2×2 metric grid.
- **More case studies** (two-column tile cards): EV Charging Grid Intelligence, Tenura SaaS Analytics Dashboard, Insight Guardian (Autonomous Reliability Platform), Opportunity Finder for Grants.
- **Analyses & experiments**: a two-column list of short items that link to a PDF or scenario: SaaS Churn and Retention Playbook, Algorithmic Airbnb Pricing, Amazon E-commerce Returns, Airline Customer Satisfaction, Global Energy Transition, Morocco Electricity Consumption, LinkedIn Post Generator. State that recommendations here are analytical, not implemented results.

### Case study detail (`/case-studies/:slug`)
Header band (`hero-wash orbs` + ridge): back link, tag and status chip, h1, summary, organisation and period, link buttons, and the visual panel on the right. Below it, a `.glass-frozen` "Impact at a glance" panel (or "Prototype at a glance" for prototypes). Then a two-column layout: a sticky left table of contents (15rem; highlights the section in view with `aria-current="location"`, and becomes a `.glass-frozen` `<details>` on mobile) and the content (max 48rem). Use this exact section order and **hide any section with no content**:
Project overview · Background & context · Problem statement · Objectives · My role & responsibilities (id `role`) · Approach & strategy · Product architecture & solution (flow diagram: 4 columns joined by arrows, stacked with down arrows on mobile, with a caption stating it is illustrative; feature cards; technology chips; gallery) · Execution & implementation (vertical timeline) · Challenges & decisions · Results & measurable impact · Key learnings · Related projects (3 cards on a `surface-alt` band) then the CTA block.
For Results, show **"Delivered under my product and project leadership"** (pale blue panel) separately from **"Programme and platform outcomes"** (white card), so personal contribution is never mixed with programme-wide results. For prototypes, show a plain statement that no business outcomes have been measured and list what was delivered.

### Apps (`/apps`)
PageHero "AI-Powered Apps for **Everyday Problems**" (highlight on its own line), description "Consumer and utility applications combining AI, data and intuitive design to solve everyday problems.", a row of four themes with icons (Health & Fitness, Well-being, Productivity, AI Utilities), and two overlapping phones on the right. Below: filter bar (All Apps + those four) and a note that everything is a prototype with sample data. Large alternating cards (image left, then right): Nutriora, Antar Yatra, Field Mentor, PromptForge. Each card shows categories, status chip, name, tagline, description, four key features with check icons, a technology chip list, an optional footnote, and "View prototype ↗" plus an optional "Related case study →".

### Web Platforms (`/web-platforms`)
PageHero "Powerful Web Platforms for **Real-World Impact**" with a laptop-style browser frame (a slim grey base under it). Filter bar: All Platforms, Dashboards, Enterprise Tools, Analytics Platforms. Alternating large cards (visual left or right): Shiksha MP, Logistics Intelligence Platform, E-commerce Marketplace, Insight Guardian, GridIntel, Tenura, Opportunity Finder. Each has tag, status, name, subtitle, description, highlight chips, up to three metrics, "View project →" and an optional "Open the prototype ↗".

### About (`/about`)
Hero with a first-person intro, education line (B.Com (Hons.), Shri Ram College of Commerce, University of Delhi, 2018-2021), location, a "Download resume (PDF)" button, and the square portrait (not the cut-out) in a white rounded frame. Then **Experience** (a row per role: company, role and dates on the left at 19rem, bullet points on the right), an "Earlier experience & initiatives" two-column list, **Skills** as six cards on a `surface-alt` band (no bars or percentages), **Recognition & learning**, **Interests**, and the CTA block.

### Contact (`/contact`)
Hero band with ridge. Three cards: Email (mailto button and a "Copy" button that shows "Copied", with a graceful message if the clipboard is blocked), LinkedIn (opens in a new tab), Resume (downloads `Ayush-Soni-Resume.pdf` from `/assets/ayush-resume.pdf`). No form.

### 404
Friendly centred message with two buttons. The page returns `noindex`.

---

## PART C — Quality, SEO and polish

- **Responsive**: test at 1440, 1280, 1024, 768, 390 and 360px. No horizontal scrolling at any width. Targets at least 44px tall. Stack cards on mobile and reorder hero content logically. Phones get lighter blur (already in the CSS).
- **Motion**: only the effects above, plus a short fade-and-rise when the route changes (not on first load), button colour transitions, and a subtle 1.5% scale on product visuals when their card is hovered. Honour `prefers-reduced-motion`. No parallax, no floating or looping animations.
- **Accessibility**: one `h1` per page, labelled landmarks, visible focus rings (2px blue outline, 2px offset), `aria-label` on icon buttons, external links announce "(opens in a new tab)" in a visually hidden span, image `alt` text that says what the screenshot shows, and all colours meeting WCAG AA. The dialog, menu and filters must work with the keyboard only.
- **Images**: convert screenshots to responsive WebP with `srcset`, `sizes`, explicit width and height (no layout shift), `loading="lazy"` except the hero image, and a graceful fallback if one fails to load. Do not use any image or screenshot that is not one I attached.
- **SEO**: a unique title and description per route, canonical URL, Open Graph and Twitter card tags with a 1200×630 share image, a Person JSON-LD block, `sitemap.xml`, `robots.txt` and `llms.txt` listing all routes including every case study. Prerender the public routes to static HTML if the Lovable setup allows it; otherwise update `document.title` and the meta tags on each route change. Keep my Google site-verification tag.
- **Targets**: Lighthouse 95+ for performance, and 100 for accessibility, best practices and SEO, on mobile.

### Content integrity (strict)
Use only the facts below and what I attach. Never invent metrics, users, revenue, launch status or technologies. Where something is missing, leave the section out.

- **Contact**: soniayush9991@gmail.com, https://www.linkedin.com/in/ayush9991/, resume at `/assets/ayush-resume.pdf`. Do not add a phone number, a Calendly link or any other address.
- **Roles**: Central Square Foundation, Project Manager (April 2025 – October 2026, confirm this end date with me) and Project Associate (Jan 2024 – Mar 2025). Dusaan Retail Technologies, Founders' Office (Jul 2022 – Jan 2023). Zinnov Management Consulting, Consultant (Jul 2021 – Mar 2022).
- **Shiksha MP** (Education, in production): statewide FLN monitoring ecosystem for Madhya Pradesh. Technology moved from The Education Alliance to Central Square Foundation in Aug 2024, and vendor from VB Tech to ManPrax in Apr 2025. Platform outcomes: 52 districts, 7,000+ stakeholders, 250,000 monthly spot assessments, 85,000 schools, 4M+ students impacted, Q2 unique school coverage 72% vs 53% previous annual average, 40%+ year-on-year improvement. School Allocation and Ladder-Based Spot Assessments launched July 2026. My delivery: offline-first release with 3 engineers and 1 QA (app load 8 min → 5 s, 99.75% crash-free, 116-scenario test suite with 106 passes, 0 failures, 10 not applicable), review compliance from under 50% to about 90%, dashboard redesign that lifted monthly reporting from 50,000 to 82,000 entries.
- **E-commerce Marketplace** (past role, Dusaan): 20 → 4,000+ SKUs, listing time −75%, operating costs −30%, supplier onboarding 15 → 2 days, session time +40%, conversion +25%, page speed +40%, potential 60% cost reduction (label it as potential). No screenshots exist: use the loop diagram.
- **Prototypes** (working prototypes with demo or simulated data; no measured outcomes): LogiIntel (https://logi-intel-insight.lovable.app/), GridIntel (https://gridintel-smart.lovable.app/), Tenura (https://v0-saashub.vercel.app/), Insight Guardian (https://arpmissioncontrol.lovable.app/), Opportunity Finder (no public link), Nutriora (India-focused nutrition diary with a sandbox grocery agent; no public link yet), Antar Yatra (https://antar-yatra-mind.lovable.app/), PromptForge (https://promptforge12.lovable.app/), Field Mentor (redesign prototype, https://visitflow-offline-buddy.lovable.app).
- Do not use any statistic from the reference images (for example 2.4×, 95% forecast accuracy, 200K users, 98% on-time delivery). They are placeholders and are not real.

### Acceptance checklist
Header and footer identical on every page · every nav link and CTA works · all five filters bars work and deep-link · all seven case-study pages render, with empty sections hidden · glass visibly frosted on the header, hero chips, metrics bar, filters and CTA pane, with solid fallbacks when blur is unsupported · mountain ridge appears only as a subtle motif · no horizontal scroll at 360px · no console errors · resume downloads · `/admin` and `/auth` still work.
