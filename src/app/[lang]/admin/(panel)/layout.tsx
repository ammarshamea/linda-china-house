import { Suspense } from "react";
import AdminNav from "@/components/admin/AdminNav";
import { getLang } from "@/i18n/server";
import { requireAdmin } from "@/lib/admin/auth";

/** Checks the session on the server before any dashboard page renders. */
async function Guard({ children }: { children: React.ReactNode }) {
  await requireAdmin(await getLang());
  return <>{children}</>;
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
      <Suspense fallback={<aside className="fixed inset-y-0 start-0 hidden w-64 border-e border-line bg-white md:block" />}>
        <AdminNav />
      </Suspense>
      <main className="md:ms-64">
        <div className="mx-auto max-w-5xl px-4 py-6 md:px-8 md:py-10">
          <Suspense fallback={<Loading />}>
            <Guard>{children}</Guard>
          </Suspense>
        </div>
      </main>
    </>
  );
}
