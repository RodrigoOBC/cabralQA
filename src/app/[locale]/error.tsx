"use client";

import { usePathname } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { getContent } from "@/lib/localized-content";

export default function ErrorPage({ reset }: Readonly<{ reset: () => void }>) {
  const segment = usePathname().split("/")[1];
  const labels = getContent(isLocale(segment) ? segment : "pt").errors;
  return <main id="conteudo" className="not-found"><p className="eyebrow">{labels.eyebrow}</p><h1>{labels.heading}</h1><p>{labels.description}</p><button className="button" onClick={reset}>{labels.retry}</button></main>;
}
