// Supported site languages. Every page lives under /en or /ru.
export const locales = ["en", "ru"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

// Cookie that remembers the language picked in the switcher.
export const LOCALE_COOKIE = "lang";

export const localeNames: Record<Locale, string> = {
  en: "English",
  ru: "Русский",
};

export function hasLocale(value: string | undefined): value is Locale {
  return locales.includes(value as Locale);
}
