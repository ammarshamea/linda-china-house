import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { defaultLang, isLang, LANG_STORAGE_KEY } from "@/i18n/config";
import { SUPABASE_KEY, SUPABASE_URL } from "@/lib/supabase/env";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // "/" → the visitor's last language, otherwise Arabic.
  if (pathname === "/") {
    const saved = request.cookies.get(LANG_STORAGE_KEY)?.value;
    const url = request.nextUrl.clone();
    url.pathname = `/${saved && isLang(saved) ? saved : defaultLang}`;
    return NextResponse.redirect(url);
  }

  // "/admin" → the dashboard in the visitor's language (Chinese by default for the shop owner).
  const adminMatch = pathname.match(/^\/(ar|zh)\/admin(\/.*)?$/);
  if (!adminMatch) {
    const saved = request.cookies.get(LANG_STORAGE_KEY)?.value;
    const url = request.nextUrl.clone();
    url.pathname = `/${saved && isLang(saved) ? saved : "zh"}/admin`;
    return NextResponse.redirect(url);
  }
  const lang = adminMatch[1];

  // Dashboard: refresh the Supabase session cookie and send signed-out visitors to the sign in page.
  // Every page and Server Action under /admin checks the session again on the server.
  let response = NextResponse.next({ request });
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (list) => {
        list.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        list.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });
  // Ask the auth server (not only the cookie's signature): a session ended elsewhere, e.g. after a
  // password change or a deleted account, must count as signed out here too, or the sign-in page
  // and the dashboard would keep sending the visitor to each other.
  const { data } = await supabase.auth.getUser();
  const signedIn = !!data.user;
  if (!signedIn && request.cookies.getAll().some((c) => c.name.startsWith("sb-"))) {
    await supabase.auth.signOut({ scope: "local" }); // clears the dead session cookies
  }
  const isLogin = adminMatch[2] === "/login";
  const redirectTo = (pathname: string) => {
    const url = request.nextUrl.clone();
    url.pathname = pathname;
    url.search = "";
    const res = NextResponse.redirect(url);
    response.cookies.getAll().forEach((c) => res.cookies.set(c));
    return res;
  };
  if (!signedIn && !isLogin) return redirectTo(`/${lang}/admin/login`);
  if (signedIn && isLogin) return redirectTo(`/${lang}/admin`);
  return response;
}

export const config = {
  matcher: ["/", "/admin", "/admin/:path*", "/:lang(ar|zh)/admin", "/:lang(ar|zh)/admin/:path*"],
};
