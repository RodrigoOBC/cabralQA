"use client";

import Link, { type LinkProps } from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { isLocale, switchLocale } from "@/lib/i18n";

type Props = Omit<ComponentProps<typeof Link>, keyof LinkProps> & LinkProps;

export default function LocalizedLink({ href, ...props }: Props) {
  const pathname = usePathname();
  const segment = pathname.split("/")[1];
  const locale = isLocale(segment) ? segment : "pt";
  const target = typeof href === "string" && href.startsWith("/") && !href.startsWith("//")
    ? switchLocale(href, locale)
    : href;
  return <Link href={target} {...props} />;
}
