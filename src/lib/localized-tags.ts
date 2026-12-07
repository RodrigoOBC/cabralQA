import { tagSlug } from "./content";
import { getContent } from "./localized-content";
import type { Locale } from "./i18n";

export function localizedTag(tag: string, locale: Locale): string {
  const labels: Record<string, string> = getContent(locale).topics.labels;
  return labels[tagSlug(tag)] ?? tag;
}
