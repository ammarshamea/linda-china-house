import { lang as rootLang } from "next/root-params";
import { notFound } from "next/navigation";
import { makeCatalog } from "@/lib/catalog";
import { getStoreData } from "@/lib/db";
import { isLang, type Lang } from "./config";

/** Current language in any Server Component under app/[lang]. */
export async function getLang(): Promise<Lang> {
  const value = await rootLang();
  if (!value || !isLang(value)) notFound();
  return value;
}

/** Current language plus the catalog (from the database) resolved to it. */
export async function getCatalog() {
  const [lang, data] = await Promise.all([getLang(), getStoreData()]);
  return makeCatalog(lang, data);
}
