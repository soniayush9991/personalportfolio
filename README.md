# Ayush Soni — Portfolio

Vite + React + TypeScript + Tailwind. Every page is prerendered to static HTML.

## Run it

```bash
npm install
npm run dev        # http://localhost:8080
npm run build      # type-check, bundle, prerender, sitemap → dist/
npm run preview    # serve dist/ at http://localhost:4173
```

Node 18 or newer. Optional: set `VITE_GA_MEASUREMENT_ID` to enable Google Analytics.

## Where to edit

| What | File |
|---|---|
| Name, email, LinkedIn, resume, navigation, home metrics, capabilities | `src/data/site.ts` |
| Case studies and short analyses | `src/data/caseStudies.ts` |
| Apps | `src/data/apps.ts` |
| Web platforms (facts come from the matching case study) | `src/data/platforms.ts` |
| Experience, education, skills | `src/data/experience.ts` |
| Page titles and descriptions | `src/lib/seo.ts` |
| Colours, type, shadows | `tailwind.config.ts` |
| Glass, buttons, motion | `src/index.css` |

**Add a case study:** add one object to `caseStudies`. Its page, listing card, filters, sitemap entry and meta tags follow automatically. Empty sections are hidden.

**Add an image:** drop a PNG or JPG into `assets-src/`, run `npm run images`, then use the file name (no extension).

**Replace the resume:** overwrite `public/assets/ayush-resume.pdf`.

## Hosting

`dist/` is static. Serve `dist/<route>/index.html` for each route, and fall back to `dist/index.html` for unknown paths.
`site.url` in `src/data/site.ts` drives canonical links, Open Graph URLs and the sitemap.

See `CONTENT_TODO.md` for facts to confirm before publishing.
