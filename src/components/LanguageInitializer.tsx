'use client';

import { useLanguageInitialization } from "@/hooks/useTranslation";

export function LanguageInitializer() {
  useLanguageInitialization();
  return null;
}
