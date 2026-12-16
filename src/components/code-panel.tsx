"use client";

import { useState } from "react";
import { Icon } from "./icon";
import type { Locale } from "@/lib/i18n";
import { getContent } from "@/lib/localized-content";

export function CodePanel({ code, language, locale = "pt" }: Readonly<{ code: string; language: string; locale?: Locale }>) {
  const [status, setStatus] = useState<"idle" | "success" | "failure">("idle");
  const labels = getContent(locale).code;
  async function copyCode() {
    try { await navigator.clipboard.writeText(code); setStatus("success"); }
    catch { setStatus("failure"); }
  }
  return <div className="code-panel">
    <div className="code-panel-top">
      <span>{language}</span>
      <button aria-label={`${labels.copyExample} ${language}`} onClick={copyCode}>
        <Icon name={status === "success" ? "check" : "copy"} size={15} />
        {status === "success" ? labels.copied : labels.copy}
      </button>
    </div>
    <pre aria-label={`${labels.example} ${language}`}><code>{code}</code></pre>
    <output className="sr-only">{status === "idle" ? "" : labels[status]}</output>
  </div>;
}
