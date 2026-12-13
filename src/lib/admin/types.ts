// Shapes sent from the dashboard forms to the Server Actions.
import type { Flavor } from "@/lib/catalog";
import type { StoreSettings } from "@/lib/store-settings";

export type ActionResult = { ok: true; id?: number } | { ok: false; error: string; field?: string };

export type ProductInput = {
  id?: number;
  slug: string;
  category_id: number;
  name_ar: string;
  name_zh: string;
  desc_ar: string;
  desc_zh: string;
  price: number;
  weight_ar: string;
  weight_zh: string;
  origin_ar: string;
  origin_zh: string;
  images: string[];
  in_stock: boolean;
  featured: boolean;
  is_new: boolean;
  best_seller: boolean;
  sort: number;
  variant_group: string | null;
  flavor_ar: string | null;
  flavor_zh: string | null;
  swatch: string | null;
  flavors: Flavor[];
};

export type CategoryInput = {
  id?: number;
  slug: string;
  name_ar: string;
  name_zh: string;
  desc_ar: string;
  desc_zh: string;
  image: string | null;
  sort: number;
};

export type SettingsInput = Omit<StoreSettings, "theme">;
