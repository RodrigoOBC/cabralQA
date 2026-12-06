import type { Metadata } from "next";
import "@fontsource/space-grotesk/400.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "@fontsource/ibm-plex-mono/400.css";
import { SiteFooter, SiteHeader, SiteRails } from "@/components/site-shell";
import "./globals.css";

export const metadata: Metadata = {
  title: { default: "Studio Dev — Design & desenvolvimento", template: "%s | Studio Dev" },
  description: "Um portfólio demonstrativo de desenvolvimento web. Interfaces acessíveis, projetos de produto e notas sobre design e código.",
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body><SiteHeader /><SiteRails />{children}<SiteFooter /></body></html>;
}
