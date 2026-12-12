export const locales = ["kk", "ru", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "kk";

/** Short code shown on the language button (as in the design: "EN"). */
export const localeCodes: Record<Locale, string> = {
  kk: "KK",
  ru: "RU",
  en: "EN",
};

/** Full language names for the dropdown, each written in its own language. */
export const localeNames: Record<Locale, string> = {
  kk: "Қазақша",
  ru: "Русский",
  en: "English",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** localStorage key shared with public/index.html (the "/" redirect page). */
export const LANG_STORAGE_KEY = "lang";
