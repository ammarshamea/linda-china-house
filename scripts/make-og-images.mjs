// Builds the link-preview pictures in public/og from the white logo:
//   default-ar.png, default-zh.png  1200×630 cards shown when a page is shared (WhatsApp, Facebook, Telegram, X…)
//   panel.png                       480×630 brand panel that /og/product/… and /og/category/… put beside a product photo
// Run with `node scripts/make-og-images.mjs` after changing the logo or the wording below.
// The text is drawn with the fonts of the computer that runs the script (Arabic and Chinese system fonts).
import { mkdir, writeFile } from "node:fs/promises";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const out = new URL("public/og/", root);
await mkdir(out, { recursive: true });
const logo = await sharp(new URL("public/brand/logo-white.png", root).pathname.replace(/^\/([A-Za-z]:)/, "$1").replace(/%20/g, " ")).png().toBuffer();

const defs = `<defs>
  <radialGradient id="base" cx="0.2" cy="0.1" r="1.25">
    <stop offset="0" stop-color="#E4181C"/><stop offset="0.45" stop-color="#C8070A"/><stop offset="0.85" stop-color="#96060A"/><stop offset="1" stop-color="#6E0407"/>
  </radialGradient>
  <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stop-color="#F6D47C"/><stop offset="1" stop-color="#C99A3A"/>
  </linearGradient>
</defs>`;

/** Faint gold ripples, like the rings around the moon gate on the home page. */
const ripples = (cx, cy, radii) => radii.map((r, i) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#F6D47C" stroke-opacity="${0.34 - i * 0.08}" stroke-width="1.5"/>`).join("");

const LATIN = "Georgia, 'Times New Roman', serif";
const cards = {
  ar: {
    font: "'Segoe UI', Tahoma, Arial, sans-serif",
    lines: ["المحل الصيني في باب توما، دمشق", "سناك وحلويات وموتشي ونودلز ومشروبات صينية أصلية"],
    foot: "lindachina.vercel.app  ·  Bab Touma, Damascus, Syria",
  },
  zh: {
    font: "'Microsoft YaHei', 'SimSun', sans-serif",
    lines: ["大马士革巴布图马的中国商品店", "正宗中国零食、甜点、麻糬、方便面与饮料"],
    foot: "lindachina.vercel.app  ·  Bab Touma, Damascus, Syria",
  },
};

for (const [lang, c] of Object.entries(cards)) {
  const rtl = lang === "ar";
  // The logo sits at the reading start: right for Arabic, left for Chinese.
  const logoX = rtl ? 1200 - 96 - 300 : 96;
  const textX = rtl ? 1200 - 96 - 300 - 56 : 96 + 300 + 56;
  const anchor = rtl ? "end" : "start";
  // In right-to-left text the "start" of a line is its right edge.
  const local = rtl ? 'text-anchor="start" direction="rtl"' : 'text-anchor="start"';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">${defs}
    <rect width="1200" height="630" fill="url(#base)"/>
    ${ripples(logoX + 150, 300, [205, 262, 330])}
    <rect x="26" y="26" width="1148" height="578" rx="26" fill="none" stroke="url(#gold)" stroke-width="2.5" stroke-opacity="0.85"/>
    <text x="${textX}" y="236" text-anchor="${anchor}" font-family="${LATIN}" font-size="64" font-weight="700" fill="#FFFFFF" direction="ltr">Linda China House</text>
    <rect x="${rtl ? textX - 132 : textX}" y="266" width="132" height="5" rx="2.5" fill="url(#gold)"/>
    <text x="${textX}" y="348" ${local} font-family="${c.font}" font-size="46" font-weight="700" fill="#FFFFFF">${c.lines[0]}</text>
    <text x="${textX}" y="408" ${local} font-family="${c.font}" font-size="28" fill="#FBE3DD">${c.lines[1]}</text>
    <text x="600" y="566" text-anchor="middle" font-family="${LATIN}" font-size="22" fill="#F6D47C" direction="ltr" letter-spacing="1">${c.foot}</text>
  </svg>`;
  const mark = await sharp(logo).resize(300, 300, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  const png = await sharp(Buffer.from(svg)).composite([{ input: mark, left: logoX, top: 150 }]).png({ compressionLevel: 9, palette: false }).toBuffer();
  await writeFile(new URL(`default-${lang}.png`, out), png);
  console.log(`default-${lang}.png`, png.length);
}

// The brand panel for product and category cards.
const panelSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="630" viewBox="0 0 480 630">${defs}
  <rect width="480" height="630" fill="url(#base)"/>
  ${ripples(240, 250, [150, 196, 250])}
  <rect x="20" y="20" width="440" height="590" rx="22" fill="none" stroke="url(#gold)" stroke-width="2.5" stroke-opacity="0.85"/>
  <text x="240" y="462" text-anchor="middle" font-family="${LATIN}" font-size="38" font-weight="700" fill="#FFFFFF">Linda China House</text>
  <rect x="190" y="484" width="100" height="4" rx="2" fill="url(#gold)"/>
  <text x="240" y="532" text-anchor="middle" font-family="${LATIN}" font-size="21" fill="#F6D47C" letter-spacing="0.5">Bab Touma · Damascus · Syria</text>
</svg>`;
const small = await sharp(logo).resize(230, 230, { fit: "contain", background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
const panel = await sharp(Buffer.from(panelSvg)).composite([{ input: small, left: 125, top: 135 }]).png({ compressionLevel: 9 }).toBuffer();
await writeFile(new URL("panel.png", out), panel);
console.log("panel.png", panel.length);
