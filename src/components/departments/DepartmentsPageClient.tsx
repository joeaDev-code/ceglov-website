"use client";

import { useEffect, useState } from "react";
import type { Translation } from "@/locales/fr";
import { fr } from "@/locales/fr";
import { en } from "@/locales/en";
import { ru } from "@/locales/ru";
import { useLanguageStore, type Language } from "@/store/languageStore";
import { DepartmentsPage } from "./DepartmentsPage";

const translations: Record<Language, Translation> = { fr, en, ru };

export function DepartmentsPageClient() {
  const language = useLanguageStore((state) => state.language);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;
    void useLanguageStore.persist.rehydrate().then(() => {
      if (mounted) setHydrated(true);
    });
    return () => { mounted = false; };
  }, []);

  return <DepartmentsPage t={translations[hydrated ? language : "fr"]} />;
}
