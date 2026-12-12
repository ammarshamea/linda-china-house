// Creates (or resets) the single dashboard account and sets its numeric PIN.
//   node --env-file=.env.local scripts/create-admin.mjs 12345678
// Needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY (the secret / service_role key,
// never shipped to the browser). ADMIN_EMAIL is optional; the owner never types it.
import { createClient } from "@supabase/supabase-js";

const pin = process.argv[2] ?? "";
if (!/^\d{6,12}$/.test(pin)) {
  console.error("Usage: node --env-file=.env.local scripts/create-admin.mjs <PIN of 6 to 12 digits>");
  process.exit(1);
}
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
const email = process.env.ADMIN_EMAIL || "admin@lindachinahouse.app";
if (!url || !key) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY first.");
  process.exit(1);
}

const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

const { data: list, error: listError } = await db.auth.admin.listUsers({ perPage: 1000 });
if (listError) throw listError;
let user = list.users.find((u) => u.email === email);
if (user) {
  const { error } = await db.auth.admin.updateUserById(user.id, { password: pin });
  if (error) throw error;
  console.log("PIN updated for the existing dashboard account.");
} else {
  const { data, error } = await db.auth.admin.createUser({ email, password: pin, email_confirm: true });
  if (error) throw error;
  user = data.user;
  console.log("Dashboard account created.");
}
const { error: adminError } = await db.from("admins").upsert({ user_id: user.id });
if (adminError) throw adminError;
console.log("Done. Sign in at /admin with your PIN.");
