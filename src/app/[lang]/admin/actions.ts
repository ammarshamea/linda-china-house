"use server";

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { defaultLang, isLang } from "@/i18n/config";
import { adminClientOrNull } from "@/lib/admin/auth";
import type { ActionResult, CategoryInput, ProductInput, SettingsInput } from "@/lib/admin/types";
import { STORE_TAG } from "@/lib/db";
import { normalizeSettings, type ThemeSettings } from "@/lib/store-settings";
import { sessionClient } from "@/lib/supabase/server";
import { isThemeId } from "@/themes/registry";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/** A plain user name such as "admin" signs in as "admin@linda.local" (see scripts/create-admin.mjs). */
const USERNAME_DOMAIN = "linda.local";
const SLUG = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const fail = (error: string, field?: string): ActionResult => ({ ok: false, error, field });
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const randomSlug = (prefix: string) => `${prefix}-${Math.random().toString(36).slice(2, 8)}`;
const text = (v: unknown, max = 2000) => String(v ?? "").trim().slice(0, max);
const int = (v: unknown, min = 0, max = 1_000_000_000) => Math.min(max, Math.max(min, Math.round(Number(v) || 0)));
/** Uploaded pictures live in the bucket; paths starting with "/" are files shipped with the site. */
const isStored = (path: string) => !!path && !path.startsWith("/") && !/^https?:/.test(path);

function refresh() {
  updateTag(STORE_TAG);
}

// ---------------------------------------------------------------- session

export async function login(lang: string, email: string, password: string): Promise<ActionResult> {
  const l = isLang(lang) ? lang : defaultLang;
  const typed = text(email, 254).toLowerCase();
  const address = typed.includes("@") ? typed : `${typed}@${USERNAME_DOMAIN}`;
  if (!EMAIL.test(address) || !password) return fail("invalidLogin");
  const supabase = await sessionClient();
  const { error } = await supabase.auth.signInWithPassword({ email: address, password });
  if (error) {
    await wait(800); // slows down guessing
    return fail(error.status === 400 || error.code === "invalid_credentials" ? "wrongLogin" : "loginFailed");
  }
  // A Supabase account alone is not enough: it must also be listed in public.admins.
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    return fail("notAdmin");
  }
  redirect(`/${l}/admin`);
}

export async function logout(lang: string) {
  const supabase = await sessionClient();
  await supabase.auth.signOut();
  redirect(`/${isLang(lang) ? lang : defaultLang}/admin/login`);
}

export async function changePassword(current: string, next: string): Promise<ActionResult> {
  const supabase = await adminClientOrNull();
  if (!supabase) return fail("notAllowed");
  if (next.length < 8 || next.length > 72) return fail("weakPassword", "next");
  const { data } = await supabase.auth.getUser();
  const email = data.user?.email;
  if (!email) return fail("notAllowed");
  // Confirm the current password before changing it.
  const check = await supabase.auth.signInWithPassword({ email, password: current });
  if (check.error) {
    await wait(800);
    return fail("wrongPassword", "current");
  }
  const { error } = await supabase.auth.updateUser({ password: next });
  if (error) return fail(error.code === "weak_password" ? "weakPassword" : "error");
  return { ok: true };
}

// ---------------------------------------------------------------- products

function cleanProduct(p: ProductInput) {
  return {
    slug: text(p.slug, 80).toLowerCase(),
    category_id: int(p.category_id, 1),
    name_ar: text(p.name_ar, 200),
    name_zh: text(p.name_zh, 200),
    desc_ar: text(p.desc_ar),
    desc_zh: text(p.desc_zh),
    price: int(p.price),
    weight_ar: text(p.weight_ar, 80),
    weight_zh: text(p.weight_zh, 80),
    origin_ar: text(p.origin_ar, 80),
    origin_zh: text(p.origin_zh, 80),
    images: (Array.isArray(p.images) ? p.images : []).map((i) => text(i, 300)).filter(Boolean).slice(0, 12),
    in_stock: !!p.in_stock,
    featured: !!p.featured,
    is_new: !!p.is_new,
    best_seller: !!p.best_seller,
    sort: int(p.sort, -100000, 100000),
    variant_group: text(p.variant_group, 60) || null,
    flavor_ar: text(p.flavor_ar, 60) || null,
    flavor_zh: text(p.flavor_zh, 60) || null,
    swatch: /^#[0-9a-fA-F]{6}$/.test(p.swatch ?? "") ? p.swatch : null,
    // Rows left empty are dropped; a name given in one language only is kept as it is.
    flavors: (Array.isArray(p.flavors) ? p.flavors : [])
      .map((f) => ({ ar: text(f?.ar, 40), zh: text(f?.zh, 40), color: /^#[0-9a-fA-F]{6}$/.test(f?.color ?? "") ? f.color : "#C8070A" }))
      .filter((f) => f.ar || f.zh)
      .slice(0, 12),
  };
}

export async function saveProduct(input: ProductInput): Promise<ActionResult> {
  const supabase = await adminClientOrNull();
  if (!supabase) return fail("notAllowed");
  const row = cleanProduct(input);
  if (!row.name_ar) return fail("required", "name_ar");
  if (!row.name_zh) return fail("required", "name_zh");
  if (!row.category_id) return fail("required", "category_id");
  if (!row.slug) row.slug = randomSlug("item");
  if (!SLUG.test(row.slug)) return fail("slugInvalid", "slug");

  let previous: string[] = [];
  let id = input.id;
  if (id) {
    const { data } = await supabase.from("products").select("images").eq("id", id).maybeSingle();
    previous = data?.images ?? [];
    const { error } = await supabase.from("products").update(row).eq("id", id);
    if (error) return error.code === "23505" ? fail("slugTaken", "slug") : fail("error");
  } else {
    const { data, error } = await supabase.from("products").insert(row).select("id").single();
    if (error) return error.code === "23505" ? fail("slugTaken", "slug") : fail("error");
    id = data.id;
  }

  // Remove pictures that were taken off the product.
  const removed = previous.filter((p) => isStored(p) && !row.images.includes(p));
  if (removed.length) await supabase.storage.from("media").remove(removed);

  refresh();
  return { ok: true, id };
}

export async function setProductFlag(
  id: number,
  field: "in_stock" | "featured" | "is_new" | "best_seller",
  value: boolean,
): Promise<ActionResult> {
  const supabase = await adminClientOrNull();
  if (!supabase) return fail("notAllowed");
  if (!["in_stock", "featured", "is_new", "best_seller"].includes(field)) return fail("error");
  const { error } = await supabase.from("products").update({ [field]: !!value }).eq("id", id);
  if (error) return fail("error");
  refresh();
  return { ok: true };
}

export async function deleteProduct(id: number): Promise<ActionResult> {
  const supabase = await adminClientOrNull();
  if (!supabase) return fail("notAllowed");
  const { data } = await supabase.from("products").select("images").eq("id", id).maybeSingle();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) return fail("error");
  const stored = (data?.images ?? []).filter(isStored);
  if (stored.length) await supabase.storage.from("media").remove(stored);
  refresh();
  return { ok: true };
}

// ---------------------------------------------------------------- categories

export async function saveCategory(input: CategoryInput): Promise<ActionResult> {
  const supabase = await adminClientOrNull();
  if (!supabase) return fail("notAllowed");
  const row = {
    slug: text(input.slug, 80).toLowerCase(),
    name_ar: text(input.name_ar, 120),
    name_zh: text(input.name_zh, 120),
    desc_ar: text(input.desc_ar),
    desc_zh: text(input.desc_zh),
    image: text(input.image, 300) || null,
    sort: int(input.sort, -100000, 100000),
  };
  if (!row.name_ar) return fail("required", "name_ar");
  if (!row.name_zh) return fail("required", "name_zh");
  if (!row.slug) row.slug = randomSlug("cat");
  if (!SLUG.test(row.slug)) return fail("slugInvalid", "slug");

  let id = input.id;
  let previous: string | null = null;
  if (id) {
    const { data } = await supabase.from("categories").select("image").eq("id", id).maybeSingle();
    previous = data?.image ?? null;
    const { error } = await supabase.from("categories").update(row).eq("id", id);
    if (error) return error.code === "23505" ? fail("slugTaken", "slug") : fail("error");
  } else {
    const { data, error } = await supabase.from("categories").insert(row).select("id").single();
    if (error) return error.code === "23505" ? fail("slugTaken", "slug") : fail("error");
    id = data.id;
  }
  if (previous && previous !== row.image && isStored(previous)) await supabase.storage.from("media").remove([previous]);
  refresh();
  return { ok: true, id };
}

/** Saves the order of the categories: `ids` lists every category, first shown first. */
export async function reorderCategories(ids: number[]): Promise<ActionResult> {
  const supabase = await adminClientOrNull();
  if (!supabase) return fail("notAllowed");
  const order = [...new Set((Array.isArray(ids) ? ids : []).map((v) => int(v, 1)).filter(Boolean))].slice(0, 500);
  if (order.length === 0) return fail("required");
  const { data: current, error: readError } = await supabase.from("categories").select("id, sort");
  if (readError) return fail("error");
  const known = new Map((current ?? []).map((c) => [c.id as number, c.sort as number]));
  // Categories the list did not include (added meanwhile in another tab) keep their place after these.
  const full = [...order.filter((id) => known.has(id)), ...[...known.keys()].filter((id) => !order.includes(id))];
  const changes = full.map((id, i) => ({ id, sort: (i + 1) * 10 })).filter((c) => known.get(c.id) !== c.sort);
  const results = await Promise.all(changes.map((c) => supabase.from("categories").update({ sort: c.sort }).eq("id", c.id)));
  if (results.some((r) => r.error)) return fail("error");
  refresh();
  return { ok: true };
}

/** Deletes a category. If it still has products, `moveTo` must name the category that receives them. */
export async function deleteCategory(id: number, moveTo: number | null): Promise<ActionResult> {
  const supabase = await adminClientOrNull();
  if (!supabase) return fail("notAllowed");
  const { count } = await supabase.from("products").select("id", { count: "exact", head: true }).eq("category_id", id);
  if ((count ?? 0) > 0 && !moveTo) return fail("needsMove");
  const { data: cat } = await supabase.from("categories").select("image").eq("id", id).maybeSingle();
  const { error } = await supabase.rpc("delete_category", { target: id, move_to: (count ?? 0) > 0 ? moveTo : null });
  if (error) return fail("error");
  if (cat?.image && isStored(cat.image)) await supabase.storage.from("media").remove([cat.image]);
  refresh();
  return { ok: true };
}

// ---------------------------------------------------------------- settings and theme

async function readSettings(supabase: NonNullable<Awaited<ReturnType<typeof adminClientOrNull>>>) {
  const { data } = await supabase.from("settings").select("data").eq("id", 1).maybeSingle();
  return normalizeSettings(data?.data);
}

export async function saveSettings(input: SettingsInput): Promise<ActionResult> {
  const supabase = await adminClientOrNull();
  if (!supabase) return fail("notAllowed");
  const current = await readSettings(supabase);
  const time = (t: unknown, d: string) => (/^([01]\d|2[0-3]):[0-5]\d$/.test(String(t)) ? String(t) : d);
  const l = (v: { ar?: string; zh?: string } | undefined) => ({ ar: text(v?.ar, 300), zh: text(v?.zh, 300) });
  const next = normalizeSettings({
    ...current,
    phone: text(input.phone, 40),
    whatsapp: text(input.whatsapp, 40),
    instagram: text(input.instagram, 60).replace(/^@/, ""),
    address: l(input.address),
    area: l(input.area),
    landmark: l(input.landmark),
    hours: (input.hours ?? []).slice(0, 7).map((h) => ({
      closed: !!h.closed,
      open: time(h.open, "10:00"),
      close: time(h.close, "22:00"),
    })),
    hoursNote: l(input.hoursNote),
  });
  if (!next.whatsapp.replace(/\D/g, "")) return fail("required", "whatsapp");
  const { error } = await supabase.from("settings").update({ data: next }).eq("id", 1);
  if (error) return fail("error");
  refresh();
  return { ok: true };
}

export async function saveTheme(input: ThemeSettings): Promise<ActionResult> {
  const supabase = await adminClientOrNull();
  if (!supabase) return fail("notAllowed");
  const date = (d: unknown) => (/^\d{4}-\d{2}-\d{2}$/.test(String(d)) ? String(d) : "");
  const schedule = (input.schedule ?? [])
    .map((w) => ({ theme: w.theme, start: date(w.start), end: date(w.end) }))
    .filter((w) => isThemeId(w.theme) && w.start && w.end && w.start <= w.end)
    .slice(0, 20);
  const theme: ThemeSettings = {
    mode: input.mode === "manual" ? "manual" : "auto",
    manual: isThemeId(input.manual) ? input.manual : "normal",
    schedule,
  };
  const current = await readSettings(supabase);
  const { error } = await supabase.from("settings").update({ data: { ...current, theme } }).eq("id", 1);
  if (error) return fail("error");
  refresh();
  return { ok: true };
}
