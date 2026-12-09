import { lang as rootLang } from "next/root-params";
import { notFound } from "next/navigation";
import { catalog } from "@/lib/data";
import { isLang, type Lang } from "./config";

/** Current language in any Server Component under app/[lang]. */
export async function getLang(): Promise<Lang> {
  const value = await rootLang();
  if (!value || !isLang(value)) notFound();
  return value;
}

/** Current language plus the catalog resolved to it. */
export async function getCatalog() {
  return catalog(await getLang());
}
