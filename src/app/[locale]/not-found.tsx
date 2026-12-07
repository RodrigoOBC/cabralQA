"use client";

import Link from "@/components/localized-link";
import { Icon } from "@/components/icon";
import { usePathname } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import { getContent } from "@/lib/localized-content";

export default function NotFound() {
  const segment = usePathname().split("/")[1];
  const labels = getContent(isLocale(segment) ? segment : "pt").errors;
  return <main id="conteudo" className="not-found"><span className="error-code">404</span><h1>{labels.notFound}</h1><p>{labels.notFoundDescription}</p><Link className="button" href="/">{labels.back} <Icon name="arrow" size={18} /></Link></main>;
}
