// Builds the installable-app icons from scripts/assets/app-logo.svg: the logo in white on a red
// lacquer tile. Run with `node scripts/make-app-icons.mjs` after changing the logo.
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const logoSvg = await readFile(new URL("scripts/assets/app-logo.svg", root), "utf8");

// The logo alone, white, cropped to its own outline.
const white = logoSvg.replace(/fill="#[0-9a-fA-F]{3,6}"/g, 'fill="#FFFFFF"');
const mark = await sharp(Buffer.from(white), { density: 400 }).trim().png().toBuffer();

/** Red lacquer: a warm light from the top left, deep red in the far corner, a faint gloss band. */
const tile = (size) => `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 1024 1024">
  <defs>
    <radialGradient id="base" cx="0.26" cy="0.18" r="1.05">
      <stop offset="0" stop-color="#EE2A2E"/>
      <stop offset="0.42" stop-color="#CC0A0F"/>
      <stop offset="0.8" stop-color="#A3070B"/>
      <stop offset="1" stop-color="#7D0508"/>
    </radialGradient>
    <radialGradient id="glow" cx="0.5" cy="0.47" r="0.42">
      <stop offset="0" stop-color="#FF5A4E" stop-opacity="0.32"/>
      <stop offset="1" stop-color="#FF5A4E" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="gloss" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0.16"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
  </defs>
  <rect width="1024" height="1024" fill="url(#base)"/>
  <rect width="1024" height="1024" fill="url(#glow)"/>
  <ellipse cx="430" cy="-120" rx="760" ry="470" fill="url(#gloss)"/>
</svg>`;

async function icon(size, logoShare, file) {
  const logoSize = Math.round(size * logoShare);
  const logo = await sharp(mark).resize(logoSize, logoSize, { fit: "inside" }).toBuffer();
  const meta = await sharp(logo).metadata();
  // A soft shadow under the logo lifts it off the lacquer.
  const shadow = await sharp(logo).ensureAlpha().tint("#3A0002").blur(Math.max(1, size / 120)).modulate({ brightness: 0.6 }).toBuffer();
  const left = Math.round((size - meta.width) / 2);
  const top = Math.round((size - meta.height) / 2);
  const png = await sharp(Buffer.from(tile(size)))
    .composite([
      { input: shadow, left, top: top + Math.round(size / 110), blend: "multiply" },
      { input: logo, left, top },
    ])
    .png({ compressionLevel: 9 })
    .toBuffer();
  await writeFile(new URL(`public/icons/${file}`, root), png);
  console.log(file, size);
}

await icon(192, 0.66, "icon-192.png");
await icon(512, 0.66, "icon-512.png");
// Maskable: Android may cut the tile to a circle; the logo stays inside the 80% safe zone.
await icon(512, 0.54, "maskable-512.png");
await icon(180, 0.64, "apple-touch-icon.png");
await icon(96, 0.66, "icon-96.png");
