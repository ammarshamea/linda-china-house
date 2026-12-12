"use client";

import { createContext, useContext, useMemo } from "react";
import { makeCatalog, type StoreData } from "@/lib/catalog";
import type { ThemeId } from "@/themes/types";
import type { Lang } from "./config";

const LangContext = createContext<{ lang: Lang; data: StoreData | null; theme: ThemeId }>({ lang: "ar", data: null, theme: "normal" });

export function LangProvider({ lang, data, theme, children }: { lang: Lang; data: StoreData; theme: ThemeId; children: React.ReactNode }) {
  const value = useMemo(() => ({ lang, data, theme }), [lang, data, theme]);
  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

/** Current language in a Client Component. */
export function useLang(): Lang {
  return useContext(LangContext).lang;
}

/** Seasonal theme shown today. */
export function useTheme(): ThemeId {
  return useContext(LangContext).theme;
}

/** Catalog resolved to the current language, in a Client Component. */
export function useCatalog() {
  const { lang, data } = useContext(LangContext);
  if (!data) throw new Error("useCatalog must be used inside LangProvider");
  return useMemo(() => makeCatalog(lang, data), [lang, data]);
}
