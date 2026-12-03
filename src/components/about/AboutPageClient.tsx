"use client";

import { useEffect, useState } from "react";
import type { Translation } from "@/locales/fr";
import { fr } from "@/locales/fr";
import { en } from "@/locales/en";
import { ru } from "@/locales/ru";
import { useLanguageStore, type Language } from "@/store/languageStore";
import { AboutPage } from "./AboutPage";

const translations: Record<Language, Translation> = { fr, en, ru };

export function AboutPageClient() {
  const language = useLanguageStore((state) => state.language);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    // Respecte la stratégie skipHydration définie dans le store existant.
    void useLanguageStore.persist.rehydrate();
    setHydrated(true);
  }, []);

  // Affiche le français de manière stable avant l'hydratation du stockage.
  const activeLanguage = hydrated ? language : "fr";
  return <AboutPage t={translations[activeLanguage]} />;
}
