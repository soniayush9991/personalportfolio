// Writes one static HTML file per route (content + meta tags), plus sitemap.xml and robots.txt.
import fs from "node:fs/promises";
import path from "node:path";

const { render, routes, metaFor, canonicalFor, personJsonLd, site } = await import("../dist-ssr/entry-server.js");
const template = await fs.readFile("dist/index.html", "utf8");
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

const page = (route, meta, html, tag) => {
  const url = canonicalFor(route);
  const head = [
    `<title>${esc(meta.title)}</title>`,
    `<meta name="description" content="${esc(meta.description)}" />`,
    `<meta name="author" content="${esc(site.name)}" />`,
    `<meta name="robots" content="${meta.noindex ? "noindex" : "index,follow"}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="${esc(site.name)}" />`,
    `<meta property="og:title" content="${esc(meta.title)}" />`,
    `<meta property="og:description" content="${esc(meta.description)}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${site.url}/og.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<script type="application/ld+json">${JSON.stringify(personJsonLd).replace(/</g, "\\u003c")}</script>`,
  ].join("\n    ");
  return template
    .replace("<!--app-head-->", () => head)
    .replace('<div id="root"><!--app-html--></div>', () => `<div id="root"${tag ? ` data-route="${tag}"` : ""}>${html}</div>`);
};

for (const route of routes) {
  const file = route === "/" ? "dist/index.html" : `dist${route}/index.html`;
  await fs.mkdir(path.dirname(file), { recursive: true });
  await fs.writeFile(file, page(route, metaFor(route), render(route), route));
}
await fs.writeFile("dist/404.html", page("/404", metaFor("/404"), render("/404"), ""));

await fs.writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map((r) => `  <url><loc>${canonicalFor(r)}</loc></url>`)
    .join("\n")}\n</urlset>\n`,
);
await fs.writeFile("dist/robots.txt", `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
await fs.writeFile(
  "dist/llms.txt",
  `# ${site.name}\n\n> ${site.shortIntro}\n\n## Pages\n\n${routes.map((r) => `- [${metaFor(r).title}](${r}): ${metaFor(r).description}`).join("\n")}\n`,
);
await fs.rm("dist-ssr", { recursive: true, force: true });
console.log(`Prerendered ${routes.length} routes`);
