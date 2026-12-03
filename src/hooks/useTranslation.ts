'use client';

import { useEffect } from 'react';
import { fr } from '@/locales/fr';
import { en } from '@/locales/en';
import { ru } from '@/locales/ru';
import { useLanguageStore } from '@/store/languageStore';
const dictionaries = { fr, en, ru };
export function useTranslation() {
  const language = useLanguageStore((state) => state.language);
  const setLanguage = useLanguageStore((state) => state.setLanguage);
  return { t: dictionaries[language], language, setLanguage };
}
export function useLanguageInitialization() {
  const { t, language } = useTranslation();
  useEffect(() => { void useLanguageStore.persist.rehydrate(); }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.metaTitle;
    const tags: Array<[string, string, string]> = [['name', 'description', t.metaDescription], ['property', 'og:title', t.metaTitle], ['property', 'og:description', t.metaDescription]];
    for (const [attribute, key, content] of tags) {
      document.querySelector(`meta[${attribute}="${key}"]`)?.setAttribute('content', content);
    }
  }, [language, t]);
}
