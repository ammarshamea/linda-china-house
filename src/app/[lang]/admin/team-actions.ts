"use server";

import { sessionClient } from "@/lib/supabase/server";

export type TeamMember = {
  id: string;
  email: string;
  role: "owner" | "admin";
  createdAt: string;
  lastSignIn: string | null;
  you: boolean;
};

type Reply = { ok: true; admins?: TeamMember[] } | { ok: false; error: string };

/**
 * Calls the `admins` Edge Function with the signed-in user's token. The function itself
 * refuses anyone who is not the owner; this check only saves a round trip.
 */
async function call(body: Record<string, unknown>): Promise<Reply> {
  const supabase = await sessionClient();
  const { data: owner } = await supabase.rpc("is_owner");
  if (!owner) return { ok: false, error: "notAllowed" };
  const { data, error } = await supabase.functions.invoke<Reply>("admins", { body });
  if (error || !data) return { ok: false, error: "unavailable" };
  return data;
}

export async function listTeam() {
  return call({ action: "list" });
}

export async function createTeamMember(email: string, password: string) {
  return call({ action: "create", email, password });
}

export async function deleteTeamMember(id: string) {
  return call({ action: "delete", id });
}
