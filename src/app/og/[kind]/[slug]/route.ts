import sharp from "sharp";
import { mediaUrl } from "@/lib/catalog";
import { getStoreData } from "@/lib/db";
import { abs, OG_SIZE } from "@/lib/seo/site";

/*
 * Link-preview picture of one product or category: /og/product/<slug>, /og/category/<slug>.
 * The item's own photo on the left, the store's brand panel (public/og/panel.png) on the right,
 * as a 1200×630 JPEG that WhatsApp, Facebook, Telegram, X and LinkedIn all accept.
 * No text is drawn here (the preview's title and description come from the page), so Arabic
 * and Chinese names never depend on the server's fonts.
 */

const PHOTO_WIDTH = 720;

async function picture(url: string) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`picture ${res.status}`);
  return Buffer.from(await res.arrayBuffer());
}

/** The photo that stands for the item, or nothing when the item is unknown or has no photo. */
async function photoOf(kind: string, slug: string) {
  const { products, categories } = await getStoreData();
  if (kind === "product") return products.find((p) => p.slug === slug)?.images[0];
  if (kind !== "category") return undefined;
  const category = categories.find((c) => c.slug === slug);
  return category && (category.image ?? products.find((p) => p.category_id === category.id)?.images[0]);
}

export async function GET(request: Request, { params }: { params: Promise<{ kind: string; slug: string }> }) {
  const { kind, slug } = await params;
  const fallback = () => Response.redirect(abs("/og/default-ar.png"), 302);
  // Pictures are read from the deployment that serves this request, so a new build never waits on an older one.
  const here = (path: string) => new URL(path, request.url).href;
  const source = await photoOf(kind, slug);
  if (!source) return fallback();

  try {
    const [photo, panel] = await Promise.all([picture(here(mediaUrl(source))), picture(here("/og/panel.png"))]);
    const { width, height } = OG_SIZE;
    // The photo fills the left part; tall photos are shown whole over a blurred copy of themselves.
    const backdrop = await sharp(photo).resize(PHOTO_WIDTH, height, { fit: "cover" }).blur(30).modulate({ brightness: 0.96 }).toBuffer();
    const whole = await sharp(photo).resize(PHOTO_WIDTH, height, { fit: "inside" }).toBuffer({ resolveWithObject: true });
    const jpeg = await sharp({ create: { width, height, channels: 3, background: "#C8070A" } })
      .composite([
        { input: backdrop, left: 0, top: 0 },
        { input: whole.data, left: Math.round((PHOTO_WIDTH - whole.info.width) / 2), top: Math.round((height - whole.info.height) / 2) },
        { input: panel, left: PHOTO_WIDTH, top: 0 },
      ])
      .jpeg({ quality: 84, mozjpeg: true })
      .toBuffer();
    return new Response(new Uint8Array(jpeg), {
      headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800" },
    });
  } catch {
    return fallback();
  }
}
