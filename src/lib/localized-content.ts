import portuguese from "../content/pt.json";
import english from "../content/en.json";
import type { Locale } from "./i18n";

export type LocalizedContent = typeof portuguese;

// Both JSON files must have the same structure, regardless of their wording.
const contents: Record<Locale, LocalizedContent> = {
  pt: portuguese,
  en: english,
};

export function getContent(locale: Locale): LocalizedContent {
  return contents[locale];
}
