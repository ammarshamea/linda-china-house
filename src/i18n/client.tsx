"use client";

import { createContext, useContext, useMemo } from "react";
import { catalog } from "@/lib/data";
import type { Lang } from "./config";

const LangContext = createContext<Lang>("zh");

export function LangProvider({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return <LangContext.Provider value={lang}>{children}</LangContext.Provider>;
}

/** Current language in a Client Component. */
export function useLang(): Lang {
  return useContext(LangContext);
}

/** Catalog resolved to the current language, in a Client Component. */
export function useCatalog() {
  const lang = useLang();
  return useMemo(() => catalog(lang), [lang]);
}
