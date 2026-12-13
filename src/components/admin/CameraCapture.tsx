"use client";

import { useRouter } from "next/navigation";
import { useId, useRef, useState } from "react";
import type { Lang } from "@/i18n/config";
import { admin } from "@/i18n/messages/admin";
import { btn } from "./ui";
import { uploadImage } from "./uploadImage";

export const CameraIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M4 8.5A2.5 2.5 0 0 1 6.5 6h1.3l1.4-2h5.6l1.4 2h1.3A2.5 2.5 0 0 1 20 8.5v8a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5Z" />
    <circle cx="12" cy="12.5" r="3.6" />
  </svg>
);

/**
 * A button that opens the phone's back camera (a file picker on a computer) and hands over the
 * photo. The input sits inside the label, so the tap that opens the camera is the user's own.
 */
export function CameraInput({ label, busy, onFile, className }: { label: string; busy?: boolean; onFile: (file: File) => void; className: string }) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  return (
    <label htmlFor={id} className={`${className} cursor-pointer has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-red/40 ${busy ? "pointer-events-none opacity-70" : ""}`}>
      <input
        ref={input}
        id={id}
        type="file"
        accept="image/*"
        capture="environment"
        className="sr-only"
        disabled={busy}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (input.current) input.current.value = "";
          if (file && file.type.startsWith("image/")) onFile(file);
        }}
      />
      {busy ? <span aria-hidden="true" className="size-4 animate-spin rounded-full border-2 border-current border-t-transparent" /> : <CameraIcon />}
      {label}
    </label>
  );
}

/** Products page: take a photo, upload it, and open a new product that fills itself from the photo. */
export default function CameraAddButton({ lang }: { lang: Lang }) {
  const t = admin[lang].products.camera;
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);

  async function take(file: File) {
    setBusy(true);
    setError(false);
    try {
      const path = await uploadImage(file, "products");
      router.push(`/${lang}/admin/products/new?photo=${encodeURIComponent(path)}`);
    } catch {
      setError(true);
      setBusy(false);
    }
  }

  return (
    <span className="flex flex-col items-end gap-1.5">
      <CameraInput label={busy ? t.uploading : t.add} busy={busy} onFile={take} className={btn.secondary} />
      {error && (
        <span role="alert" className="text-[13px] font-semibold text-red-deep">
          {t.errors.upload}
        </span>
      )}
    </span>
  );
}
