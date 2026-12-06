"use client";

export default function ErrorPage({ reset }: { reset: () => void }) {
  return <main id="conteudo" className="not-found"><p className="eyebrow">Algo não saiu como esperado</p><h1>Vamos tentar de novo?</h1><p>Não foi possível carregar esta página agora.</p><button className="button" onClick={reset}>Tentar novamente</button></main>;
}
