import type { Metadata } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import { SiteFooter, SiteHeader, SiteRails } from "@/components/site-shell";
import { notFound } from "next/navigation";
import { htmlLang, isLocale, locales } from "@/lib/i18n";
import "../globals.css";

export const metadata: Metadata = {
  title: { default: "Studio Dev — Design & desenvolvimento", template: "%s | Studio Dev" },
  description: "Um portfólio demonstrativo de desenvolvimento web. Interfaces acessíveis, projetos de produto e notas sobre design e código.",
  robots: { index: false, follow: false },
};

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function RootLayout({ children, params }: Readonly<{ children: React.ReactNode; params: Promise<{ locale: string }> }>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={htmlLang(locale)}><body><SiteHeader /><SiteRails />{children}<SiteFooter /></body></html>;
}
