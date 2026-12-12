// Gives a Supabase account access to the dashboard (and creates it if needed).
//   node --env-file=.env.local scripts/create-admin.mjs owner@example.com            (account already exists)
//   node --env-file=.env.local scripts/create-admin.mjs owner@example.com "password" (create or reset password)
// Needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY (secret key, only on your own computer).
import { createClient } from "@supabase/supabase-js";

const [emailArg, password] = process.argv.slice(2);
const email = (emailArg ?? "").trim().toLowerCase();
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || (password !== undefined && password.length < 8)) {
  console.error('Usage: node --env-file=.env.local scripts/create-admin.mjs <email> ["password, 8+ characters"]');
  process.exit(1);
}
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) {
  console.error("Set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SECRET_KEY first.");
  process.exit(1);
}

const db = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

const { data: list, error: listError } = await db.auth.admin.listUsers({ perPage: 1000 });
if (listError) throw listError;
let user = list.users.find((u) => u.email?.toLowerCase() === email);
if (user && password) {
  const { error } = await db.auth.admin.updateUserById(user.id, { password });
  if (error) throw error;
  console.log("Password updated.");
} else if (!user) {
  if (!password) {
    console.error("No account with this email yet: add a password to create it.");
    process.exit(1);
  }
  const { data, error } = await db.auth.admin.createUser({ email, password, email_confirm: true });
  if (error) throw error;
  user = data.user;
  console.log("Account created.");
}
const { error: adminError } = await db.from("admins").upsert({ user_id: user.id });
if (adminError) throw adminError;
console.log(`Done: ${email} can sign in at /admin.`);
