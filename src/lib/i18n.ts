/** Supported URL locales. Keep this list in sync with the translated content. */
export const locales = ["pt", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  const supported: readonly string[] = locales;
  return supported.includes(value);
}

export function htmlLang(locale: Locale): string {
  return locale === "pt" ? "pt-BR" : "en";
}

/**
 * Replace only the leading locale segment, retaining the path, query and hash.
 * A relative URL is required so this helper cannot redirect to another origin.
 */
export function switchLocale(path: string, locale: Locale): string {
  if (!path.startsWith("/") || path.startsWith("//")) {
    throw new Error("Expected a root-relative URL");
  }
  const url = new URL(path, "https://local.invalid");
  if (url.origin !== "https://local.invalid") {
    throw new Error("Expected a root-relative URL");
  }
  const segments = url.pathname.split("/");
  if (isLocale(segments[1])) segments[1] = locale;
  else segments.splice(1, 0, locale);
  const pathname = segments.join("/").replace(new RegExp(`^/${locale}/$`), `/${locale}`);
  return `${pathname}${url.search}${url.hash}`;
}

export function formatLocalizedDate(date: string, locale: Locale): string {
  return new Intl.DateTimeFormat(htmlLang(locale), {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T12:00:00Z`));
}
