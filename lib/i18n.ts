import type { Locale } from "@/content/types";
import { en } from "@/content/en";
import { es } from "@/content/es";

export const locales = ["en", "es"] as const;
export const defaultLocale: Locale = "en";

export const dictionaries = { en, es } satisfies Record<Locale, typeof en>;

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function getContent(locale: Locale) {
  return dictionaries[locale];
}

export function localePath(locale: Locale) {
  return `/${locale}`;
}

export function alternateLocale(locale: Locale): Locale {
  return locale === "en" ? "es" : "en";
}
