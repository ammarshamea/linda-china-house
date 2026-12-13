import "server-only";
import type { CategoryRow, ProductRow } from "@/lib/catalog";
import { normalizeSettings } from "@/lib/store-settings";
import type { sessionClient } from "@/lib/supabase/server";

type Client = Awaited<ReturnType<typeof sessionClient>>;

const PRODUCT_COLUMNS =
  "id, slug, category_id, name_ar, name_zh, desc_ar, desc_zh, price, weight_ar, weight_zh, origin_ar, origin_zh, images, in_stock, featured, is_new, best_seller, sort, variant_group, flavor_ar, flavor_zh, swatch, flavors";

/** Fresh (uncached) reads for the dashboard. */
export async function adminProducts(db: Client) {
  const { data, error } = await db.from("products").select(PRODUCT_COLUMNS).order("sort").order("id");
  if (error) throw new Error(error.message);
  return data as ProductRow[];
}

export async function adminProduct(db: Client, id: number) {
  const { data } = await db.from("products").select(PRODUCT_COLUMNS).eq("id", id).maybeSingle();
  return data as ProductRow | null;
}

export async function adminCategories(db: Client) {
  const [{ data, error }, { data: products }] = await Promise.all([
    db.from("categories").select("id, slug, name_ar, name_zh, desc_ar, desc_zh, image, sort").order("sort").order("id"),
    db.from("products").select("category_id"),
  ]);
  if (error) throw new Error(error.message);
  const counts = new Map<number, number>();
  for (const p of products ?? []) counts.set(p.category_id, (counts.get(p.category_id) ?? 0) + 1);
  return (data as CategoryRow[]).map((c) => ({ ...c, count: counts.get(c.id) ?? 0 }));
}

export async function adminCategory(db: Client, id: number) {
  const { data } = await db.from("categories").select("id, slug, name_ar, name_zh, desc_ar, desc_zh, image, sort").eq("id", id).maybeSingle();
  return data as CategoryRow | null;
}

export async function adminSettings(db: Client) {
  const { data } = await db.from("settings").select("data").eq("id", 1).maybeSingle();
  return normalizeSettings(data?.data);
}
