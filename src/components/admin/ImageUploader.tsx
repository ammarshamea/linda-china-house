"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import type { AdminText } from "@/i18n/messages/admin";
import { mediaUrl } from "@/lib/catalog";
import { browserClient } from "@/lib/supabase/browser";
import { btn } from "./ui";

const MAX_SIDE = 1600;

/** Shrinks a photo in the browser and converts it to WebP, so uploads stay small. */
async function shrink(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  return new Promise((resolve, reject) =>
    canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("encode"))), "image/webp", 0.85),
  );
}

type Props = {
  t: AdminText;
  folder: "products" | "categories";
  value: string[];
  onChange: (paths: string[]) => void;
  max?: number;
};

/** Picture list for a product or category: upload straight to Supabase Storage, reorder, remove. */
export default function ImageUploader({ t, folder, value, onChange, max = 8 }: Props) {
  const inputId = useId();
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function upload(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setError("");
    const added: string[] = [];
    try {
      for (const file of Array.from(files).slice(0, max - value.length)) {
        if (!file.type.startsWith("image/")) continue;
        if (file.size > 25 * 1024 * 1024) {
          setError(t.images.tooBig);
          continue;
        }
        const blob = await shrink(file);
        const path = `${folder}/${crypto.randomUUID()}.webp`;
        const { error: err } = await browserClient().storage.from("media").upload(path, blob, {
          contentType: "image/webp",
          cacheControl: "31536000",
        });
        if (err) throw err;
        added.push(path);
      }
    } catch {
      setError(t.images.failed);
    } finally {
      if (added.length) onChange([...value, ...added]);
      setBusy(false);
      if (input.current) input.current.value = "";
    }
  }

  const move = (from: number, to: number) => {
    const next = [...value];
    const [item] = next.splice(from, 1);
    next.splice(to, 0, item);
    onChange(next);
  };

  return (
    <div className="flex flex-col gap-3">
      {value.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {value.map((path, i) => (
            <li key={path} className="flex flex-col gap-1.5 rounded-2xl border border-line bg-white p-2">
              <span className="relative block aspect-square overflow-hidden rounded-xl bg-tile">
                <Image src={mediaUrl(path)} alt="" fill sizes="200px" className="object-cover" />
                {i === 0 && max > 1 && (
                  <span className="absolute start-2 top-2 rounded-full bg-red px-2 py-0.5 text-xs font-semibold text-white">{t.images.main}</span>
                )}
              </span>
              <span className="flex flex-wrap items-center justify-between gap-1">
                {i > 0 ? (
                  <button type="button" className={btn.ghost} onClick={() => move(i, 0)}>
                    {t.images.makeMain}
                  </button>
                ) : (
                  <span />
                )}
                <button type="button" className={`${btn.ghost} text-red-deep`} onClick={() => onChange(value.filter((p) => p !== path))}>
                  {t.images.remove}
                </button>
              </span>
            </li>
          ))}
        </ul>
      )}
      {value.length < max && (
        <div>
          <input
            ref={input}
            id={inputId}
            type="file"
            accept="image/*"
            multiple={max > 1}
            className="sr-only"
            disabled={busy}
            onChange={(e) => upload(e.target.files)}
          />
          <label htmlFor={inputId} className={`${btn.secondary} cursor-pointer ${busy ? "pointer-events-none opacity-60" : ""}`}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 16V4M7 9l5-5 5 5M4 20h16" />
            </svg>
            {busy ? t.images.uploading : max > 1 ? t.images.upload : t.images.uploadOne}
          </label>
        </div>
      )}
      {error && <p className="text-[13px] font-semibold text-red-deep">{error}</p>}
    </div>
  );
}
