import type { Metadata } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import { SiteFooter, SiteHeader, SiteRails } from "@/components/site-shell";
import { notFound } from "next/navigation";
import { htmlLang, isLocale, locales } from "@/lib/i18n";
import { getContent } from "@/lib/localized-content";
import "../globals.css";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return { robots: { index: false, follow: false } };
  const labels = getContent(locale).metadata;
  return {
    title: { default: labels.title, template: "%s | RodrigoOBC" },
    description: labels.description,
    robots: { index: false, follow: false },
  };
}

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={htmlLang(locale)}><body><SiteHeader /><SiteRails />{children}<SiteFooter /></body></html>;
}
