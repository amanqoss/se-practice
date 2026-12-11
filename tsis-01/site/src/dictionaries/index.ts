import type { Locale } from "@/i18n/config";
import { en, type Dictionary } from "./en";
import { kk } from "./kk";
import { ru } from "./ru";

const dictionaries: Record<Locale, Dictionary> = { kk, ru, en };

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

export type { Dictionary };
