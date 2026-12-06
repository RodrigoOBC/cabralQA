"use client";

import { useState } from "react";
import { Icon } from "./icon";

export function CodePanel({ code, language }: { code: string; language: string }) {
  const [status, setStatus] = useState("");
  return <div className="code-panel"><div className="code-panel-top"><span>{language}</span><button aria-label={`Copiar exemplo de ${language}`} onClick={async () => { try { await navigator.clipboard.writeText(code); setStatus("Código copiado."); } catch { setStatus("Não foi possível copiar. Selecione o código para copiá-lo manualmente."); } }}><Icon name={status === "Código copiado." ? "check" : "copy"} size={15} />{status === "Código copiado." ? "Copiado" : "Copiar"}</button></div><pre tabIndex={0} aria-label={`Exemplo em ${language}`}><code>{code}</code></pre><span className="sr-only" role="status">{status}</span></div>;
}
