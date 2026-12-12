import type { Metadata } from "next";
import { admin } from "@/i18n/messages/admin";
import { getLang } from "@/i18n/server";

export async function generateMetadata(): Promise<Metadata> {
  const t = admin[await getLang()];
  return { title: t.meta, robots: { index: false, follow: false } };
}

/** Dashboard pages: no store header or footer, plain background. */
export default function AdminLayout({ children }: LayoutProps<"/[lang]/admin">) {
  return <div className="min-h-screen bg-[#F7F1E8] text-ink">{children}</div>;
}
