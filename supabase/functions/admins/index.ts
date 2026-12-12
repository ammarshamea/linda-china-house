// Dashboard accounts: list, create and delete. Only the owner (public.admins.role = 'owner') may call it.
// Runs inside Supabase with the service role, so the secret key never leaves Supabase.
// The dashboard calls it from Server Actions with the signed-in user's access token.
import { createClient } from "npm:@supabase/supabase-js@2";

type Body = { action?: string; email?: string; password?: string; id?: string };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Always 200 with { ok, ... } so the caller can read the error code.
const reply = (data: Record<string, unknown>) =>
  new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } });
const fail = (error: string) => reply({ ok: false, error });

Deno.serve(async (req) => {
  if (req.method !== "POST") return fail("notAllowed");

  const url = Deno.env.get("SUPABASE_URL")!;
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;
  const db = createClient(url, serviceKey, { auth: { persistSession: false, autoRefreshToken: false } });

  // Who is calling?
  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "");
  const { data: who } = await db.auth.getUser(token);
  const caller = who?.user;
  if (!caller) return fail("notAllowed");
  const { data: me } = await db.from("admins").select("role").eq("user_id", caller.id).maybeSingle();
  if (me?.role !== "owner") return fail("notAllowed");

  const body: Body = await req.json().catch(() => ({}));

  async function allUsers() {
    const { data, error } = await db.auth.admin.listUsers({ perPage: 1000 });
    if (error) throw error;
    return data.users;
  }

  try {
    switch (body.action) {
      case "list": {
        const [{ data: rows, error }, users] = await Promise.all([
          db.from("admins").select("user_id, role, created_at").order("created_at"),
          allUsers(),
        ]);
        if (error) throw error;
        const byId = new Map(users.map((u) => [u.id, u]));
        const admins = (rows ?? []).map((r) => ({
          id: r.user_id,
          email: byId.get(r.user_id)?.email ?? "",
          role: r.role,
          createdAt: r.created_at,
          lastSignIn: byId.get(r.user_id)?.last_sign_in_at ?? null,
          you: r.user_id === caller.id,
        }));
        // Owner first, then the oldest accounts.
        admins.sort((a, b) => (a.role === b.role ? 0 : a.role === "owner" ? -1 : 1));
        return reply({ ok: true, admins });
      }

      case "create": {
        const email = String(body.email ?? "").trim().toLowerCase();
        const password = String(body.password ?? "");
        if (!EMAIL.test(email) || email.length > 254) return fail("invalidEmail");
        if (password.length < 8 || password.length > 72) return fail("tooShort");
        if ((await allUsers()).some((u) => u.email?.toLowerCase() === email)) return fail("emailTaken");

        const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
        if (error) return fail(error.code === "weak_password" ? "tooShort" : error.code === "email_exists" ? "emailTaken" : "error");
        const { error: insertError } = await db.from("admins").insert({ user_id: data.user.id, role: "admin" });
        if (insertError) {
          await db.auth.admin.deleteUser(data.user.id); // do not leave an account without access
          return fail("error");
        }
        return reply({ ok: true });
      }

      case "delete": {
        const id = String(body.id ?? "");
        if (!id) return fail("error");
        if (id === caller.id) return fail("cantDeleteOwner");
        const { data: target } = await db.from("admins").select("role").eq("user_id", id).maybeSingle();
        if (!target) return fail("notFound");
        if (target.role === "owner") return fail("cantDeleteOwner");
        // Deleting the account also removes its admins row (on delete cascade).
        const { error } = await db.auth.admin.deleteUser(id);
        if (error) return fail("error");
        return reply({ ok: true });
      }

      default:
        return fail("error");
    }
  } catch (e) {
    console.error(e);
    return fail("error");
  }
});
