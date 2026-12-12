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

  // Dashboard: refresh the Supabase session cookie and send signed-out visitors to the PIN screen.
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
  const { data } = await supabase.auth.getClaims();
  const signedIn = !!data?.claims;
  const isLogin = adminMatch[2] === "/login";
  if (!signedIn && !isLogin) {
    const url = request.nextUrl.clone();
    url.pathname = `/${lang}/admin/login`;
    url.search = "";
    return NextResponse.redirect(url);
  }
  if (signedIn && isLogin) {
    const url = request.nextUrl.clone();
    url.pathname = `/${lang}/admin`;
    return NextResponse.redirect(url);
  }
  return response;
}

export const config = {
  matcher: ["/", "/admin", "/admin/:path*", "/:lang(ar|zh)/admin", "/:lang(ar|zh)/admin/:path*"],
};
