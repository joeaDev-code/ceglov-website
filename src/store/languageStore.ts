import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
export type Language = "fr" | "en" | "ru";
export function isLanguage(value: unknown): value is Language {
  return value === "fr" || value === "en" || value === "ru";
}
interface LanguageState {
  language: Language;
  setLanguage: (language: unknown) => void;
}
export const useLanguageStore = create<LanguageState>()(
  persist(
    (set) => ({
      language: "fr",
      setLanguage: (language) => {
        if (isLanguage(language)) set({ language });
      },
    }),
    {
      name: "ceglov-language",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
      partialize: (state) => ({ language: state.language }),
      merge: (persisted, current) => {
        const value =
          persisted && typeof persisted === "object" && "language" in persisted
            ? persisted.language
            : undefined;
        return { ...current, language: isLanguage(value) ? value : "fr" };
      },
    },
  ),
);
