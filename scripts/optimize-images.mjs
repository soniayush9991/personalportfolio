// Turns assets-src/* into responsive WebP files in public/img and records their sizes.
// Add a screenshot to assets-src/, list its widths below if it needs special ones, run `npm run images`.
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SRC = "assets-src";
const OUT = "public/img";
const widthsFor = (name, meta) => {
  if (name.startsWith("portrait")) return [420, 720, 1000];
  if (meta.height > meta.width * 1.5) return [360, 640]; // phone screens
  return [640, 1100, 1800];
};

await fs.mkdir(OUT, { recursive: true });
const manifest = {};
for (const file of (await fs.readdir(SRC)).sort()) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;
  const name = path.parse(file).name;
  const input = path.join(SRC, file);
  const meta = await sharp(input).metadata();
  const widths = [...new Set(widthsFor(name, meta).map((w) => Math.min(w, meta.width)))];
  for (const w of widths) {
    await sharp(input).resize({ width: w }).webp({ quality: 80, alphaQuality: 90 }).toFile(path.join(OUT, `${name}-${w}.webp`));
  }
  manifest[name] = { width: meta.width, height: meta.height, widths };
}
await fs.writeFile("src/data/images.generated.json", JSON.stringify(manifest, null, 2) + "\n");

// Social sharing card (1200x630)
const cut = await sharp(path.join(SRC, "portrait-cutout.png")).resize({ height: 600 }).png().toBuffer();
const card = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#FAFAFC"/><circle cx="930" cy="330" r="270" fill="#E8EEFF"/>
  <g font-family="Helvetica, Arial, sans-serif">
    <text x="72" y="150" font-size="28" font-weight="700" fill="#2563EB">Ayush Soni</text>
    <text x="72" y="250" font-size="62" font-weight="700" fill="#0F172A">Building AI Products</text>
    <text x="72" y="326" font-size="62" font-weight="700" fill="#0F172A">&amp; Systems for</text>
    <text x="72" y="402" font-size="62" font-weight="700" fill="#2563EB">Real-World Impact</text>
    <text x="72" y="500" font-size="26" fill="#475569">AI Generalist · Product Manager · Problem Solver</text>
  </g></svg>`;
await sharp(Buffer.from(card)).composite([{ input: cut, left: 630, top: 30 }]).jpeg({ quality: 86 }).toFile("public/og.jpg");
console.log(`Optimised ${Object.keys(manifest).length} images`);
