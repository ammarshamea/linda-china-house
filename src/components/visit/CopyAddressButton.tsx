"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/i18n/client";
import { info } from "@/i18n/messages/info";

export default function CopyAddressButton({ address }: { address: string }) {
  const t = info[useLang()].visit.address;
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const id = window.setTimeout(() => setState("idle"), 2500);
    return () => window.clearTimeout(id);
  }, [state]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setState("copied");
    } catch {
      setState("failed");
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-ink px-5 text-[15px] font-semibold text-ink hover:border-red hover:text-red"
    >
      {state === "copied" && (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M5 12l5 5 9-10" />
        </svg>
      )}
      <span aria-live="polite">{state === "copied" ? t.copied : state === "failed" ? t.copyFailed : t.copy}</span>
    </button>
  );
}
