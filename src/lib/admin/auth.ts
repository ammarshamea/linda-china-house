import "server-only";
import { redirect } from "next/navigation";
import type { Lang } from "@/i18n/config";
import { sessionClient } from "@/lib/supabase/server";

/**
 * Supabase client for a signed-in dashboard user, or a redirect to the sign in page.
 * Writes are also guarded by row level security (only accounts in public.admins).
 */
export async function requireAdmin(lang: Lang) {
  const supabase = await sessionClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) redirect(`/${lang}/admin/login`);
  const { data: isAdmin } = await supabase.rpc("is_admin");
  if (!isAdmin) {
    await supabase.auth.signOut();
    redirect(`/${lang}/admin/login`);
  }
  return supabase;
}

/** Same check for Server Actions, which report errors instead of redirecting. */
export async function adminClientOrNull() {
  const supabase = await sessionClient();
  const { data } = await supabase.auth.getUser();
  if (!data.user) return null;
  const { data: isAdmin } = await supabase.rpc("is_admin");
  return isAdmin ? supabase : null;
}

/** The owner account: may create dashboard accounts and delete other admins. Others go back to the overview. */
export async function requireOwner(lang: Lang) {
  const supabase = await requireAdmin(lang);
  const { data: isOwner } = await supabase.rpc("is_owner");
  if (!isOwner) redirect(`/${lang}/admin`);
  return supabase;
}

/** True when the signed-in user is the owner (for showing the Admins menu item). */
export async function isOwner() {
  const supabase = await sessionClient();
  const { data } = await supabase.rpc("is_owner");
  return data === true;
}
