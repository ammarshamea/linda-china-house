"use client";

import { useSyncExternalStore } from "react";
import { useCatalog } from "@/i18n/client";
import { info } from "@/i18n/messages/info";
import { isOpenAt } from "@/lib/store-settings";

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
}

/**
 * "Open now" pill. Judged against the store's hours in Damascus time, whatever the visitor's own
 * time zone. The time is only read in the browser (the server snapshot is null), so the
 * prerendered HTML never contains a stale status.
 */
export default function OpenStatus() {
  const { lang, site } = useCatalog();
  const t = info[lang].visit.hours;
  const status = useSyncExternalStore(
    subscribe,
    () => (isOpenAt(site.schedule, new Date()) ? "open" : "closed"),
    () => null,
  );
  if (!status) return null;

  const open = status === "open";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-[5px] text-[13px] font-semibold md:px-3 md:py-1.5 md:text-sm ${
        open ? "bg-[#E6F2EA] text-[#1F6B3A]" : "bg-red-soft text-red-deep"
      }`}
    >
      <span aria-hidden="true" className={`size-[7px] rounded-full md:size-2 ${open ? "bg-[#1F6B3A]" : "bg-red-deep"}`} />
      {open ? t.open : t.closed}
    </span>
  );
}
