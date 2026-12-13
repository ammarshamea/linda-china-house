import { Suspense } from "react";
import AdminNav, { PreviewSiteButton } from "@/components/admin/AdminNav";
import { lacquer } from "@/components/admin/Decor";
import { getLang } from "@/i18n/server";
import { isOwner, requireAdmin } from "@/lib/admin/auth";

/** Checks the session on the server before any dashboard page renders. */
async function Guard({ children }: { children: React.ReactNode }) {
  await requireAdmin(await getLang());
  return <>{children}</>;
}

/** The menu, with the Admins item for the owner only. */
async function Nav() {
  return <AdminNav owner={await isOwner()} />;
}

function Loading() {
  return (
    <div className="flex flex-col gap-4" aria-busy="true">
      <div className="h-9 w-48 animate-pulse rounded-full bg-black/5" />
      <div className="h-40 animate-pulse rounded-3xl bg-black/5" />
      <div className="h-40 animate-pulse rounded-3xl bg-black/5" />
    </div>
  );
}

export default function PanelLayout({ children }: LayoutProps<"/[lang]/admin">) {
  return (
    <>
      <Suspense fallback={<aside className={`fixed inset-y-0 start-0 hidden w-64 md:block ${lacquer}`} />}>
        <Nav />
      </Suspense>
      <main className="min-h-screen bg-[radial-gradient(#E9DCC6_1px,transparent_1px)] [background-size:22px_22px] md:ms-64">
        <div className="mx-auto max-w-6xl px-4 py-6 md:px-10 md:py-10">
          <div className="mb-4 flex justify-end">
            <PreviewSiteButton />
          </div>
          <Suspense fallback={<Loading />}>
            <Guard>{children}</Guard>
          </Suspense>
        </div>
      </main>
    </>
  );
}
