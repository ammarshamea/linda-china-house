import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import type { CategoryRow, ProductRow, StoreData } from "./catalog";
import { normalizeSettings, resolveTheme, storeToday } from "./store-settings";
import { publicClient } from "./supabase/public";

/** Cache tag of everything read from the database; the dashboard expires it after each change. */
export const STORE_TAG = "store";

/** Catalog and settings for the public site. Cached until the dashboard changes something. */
export async function getStoreData(): Promise<StoreData> {
  "use cache";
  cacheTag(STORE_TAG);
  cacheLife("max");
  const db = publicClient();
  const [cats, prods, settings] = await Promise.all([
    db.from("categories").select("id, slug, name_ar, name_zh, desc_ar, desc_zh, image, sort, updated_at").order("sort"),
    db
      .from("products")
      .select(
        "id, slug, category_id, name_ar, name_zh, desc_ar, desc_zh, price, weight_ar, weight_zh, origin_ar, origin_zh, images, in_stock, featured, is_new, best_seller, sort, variant_group, flavor_ar, flavor_zh, swatch, flavors, updated_at",
      )
      .order("sort"),
    db.from("settings").select("data, updated_at").eq("id", 1).maybeSingle(),
  ]);
  const error = cats.error ?? prods.error ?? settings.error;
  if (error) throw new Error(`Could not load the store from Supabase: ${error.message}`);
  return {
    categories: (cats.data ?? []) as CategoryRow[],
    products: (prods.data ?? []) as ProductRow[],
    settings: normalizeSettings(settings.data?.data),
    settingsUpdatedAt: settings.data?.updated_at ?? null,
  };
}

/** The theme shown today. Re-checked every hour so scheduled themes switch on and off by themselves. */
export async function getActiveTheme() {
  "use cache";
  cacheTag(STORE_TAG);
  cacheLife("hours");
  const { settings } = await getStoreData();
  return resolveTheme(settings.theme, storeToday());
}
