"use client";

import { useSyncExternalStore } from "react";
import { useLang } from "@/i18n/client";
import { info } from "@/i18n/messages/info";
import { storeTimeZone, weeklySchedule } from "./location";

const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/** Returns "open" or "closed" for the current moment in the store's time zone. */
function currentStatus(): "open" | "closed" {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: storeTimeZone,
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(new Date());
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const day = weekdays.indexOf(get("weekday"));
  const minutes = Number(get("hour")) * 60 + Number(get("minute"));
  const today = weeklySchedule[day];
  return today && minutes >= today.open && minutes < today.close ? "open" : "closed";
}

function subscribe(onChange: () => void) {
  const id = window.setInterval(onChange, 60_000);
  return () => window.clearInterval(id);
}

/**
 * "Open now" pill. The time is only read in the browser (the server snapshot is null),
 * so the prerendered HTML never contains a stale status.
 */
export default function OpenStatus() {
  const t = info[useLang()].visit.hours;
  const status = useSyncExternalStore(subscribe, currentStatus, () => null);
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
