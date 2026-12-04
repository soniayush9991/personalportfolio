import { apps } from "@/data/apps";
import { caseStudies, getCaseStudy } from "@/data/caseStudies";
import { education, skills } from "@/data/experience";
import { site } from "@/data/site";

export interface Meta {
  title: string;
  description: string;
  noindex?: boolean;
}

const pages: Record<string, Meta> = {
  "/": { title: "Ayush Soni | AI Generalist & Product Manager", description: "Ayush Soni builds AI products and systems for real-world impact across education, operations and consumer experiences." },
  "/case-studies": { title: "Case Studies | Ayush Soni", description: "Product, data and AI case studies: from complex problems to scalable solutions across education, operations and consumer products." },
  "/apps": { title: "Apps | Ayush Soni", description: `AI-powered apps and prototypes including ${apps.slice(0, 3).map((a) => a.name).join(", ")}.` },
  "/web-platforms": { title: "Web Platforms | Ayush Soni", description: "Dashboards, enterprise tools and analytics platforms designed to turn insights into action." },
  "/about": { title: "About | Ayush Soni", description: "Product manager and AI generalist with experience in product development, consulting and technology-enabled public systems. B.Com (Hons.), SRCC." },
  "/contact": { title: "Get in Touch | Ayush Soni", description: "Contact Ayush Soni about product roles, AI projects and collaborations. Email, LinkedIn and resume." },
};

export const routes = [...Object.keys(pages), ...caseStudies.map((c) => `/case-studies/${c.slug}`)];

export function metaFor(pathname: string): Meta {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (pages[path]) return pages[path];
  const study = path.startsWith("/case-studies/") ? getCaseStudy(path.split("/")[2]) : undefined;
  if (study) return { title: `${study.title} | Ayush Soni`, description: study.summary };
  return { title: "Page not found | Ayush Soni", description: "This page does not exist.", noindex: true };
}

export const canonicalFor = (path: string) => site.url + (path === "/" ? "/" : path);

export const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  url: site.url + "/",
  jobTitle: "AI Generalist & Product Manager",
  email: `mailto:${site.email}`,
  sameAs: [site.linkedin],
  alumniOf: education.school,
  knowsAbout: skills.map((s) => s.group),
};

/** Keeps head tags in step during client-side navigation (first load is prerendered). */
export function applyMeta(pathname: string) {
  const meta = metaFor(pathname);
  document.title = meta.title;
  const set = (selector: string, attr: string, value: string) => document.head.querySelector(selector)?.setAttribute(attr, value);
  set('meta[name="description"]', "content", meta.description);
  set('meta[property="og:title"]', "content", meta.title);
  set('meta[property="og:description"]', "content", meta.description);
  set('meta[property="og:url"]', "content", canonicalFor(pathname));
  set('link[rel="canonical"]', "href", canonicalFor(pathname));
  set('meta[name="robots"]', "content", meta.noindex ? "noindex" : "index,follow");
}
