import type { Project } from "@/lib/content";
import type { Locale } from "@/lib/i18n";
import { getContent } from "@/lib/localized-content";

export function ProjectArt({ variant, compact = false, locale = "pt" }: { variant: Project["variant"]; compact?: boolean; locale?: Locale }) {
  const en = locale === "en";
  return <div className={`project-art art-${variant} ${compact ? "art-compact" : ""}`} aria-hidden="true">
    <div className="art-window">
      <div className="art-toolbar"><i /><i /><i /><span>{variant === "analytics" ? "orbita.app / overview" : variant === "music" ? (en ? "frequency / discover" : "frequencia / descobrir") : (en ? "between the lines / issue 01" : "entrelinhas / edição 01")}</span><b>↗</b></div>
      {en ? <div className="editorial-main"><div className="editorial-masthead"><span>{variant === "analytics" ? "orbit" : variant === "music" ? "frequency" : "between the lines"}</span><small>A concept study.</small></div><div className="editorial-nav"><span>Explore</span><span>Ideas</span><span>Discover</span><span>About</span></div><div className="editorial-story"><div><small>A closer look</small><h4>Ideas<br />in <em>motion.</em></h4><p>An original illustration for a sample project.</p><span>Explore ↗</span></div><div className="editorial-picture"><i /><b /><span>a new<br />perspective</span></div></div></div> : <>
      {variant === "analytics" && <div className="analytics-layout">
        <div className="art-sidebar"><span className="art-brand">ó<span>rbita</span></span><span className="sidebar-active">Visão geral</span><span>Relatórios</span><span>Audiência</span><span>Configurações</span><div className="sidebar-bottom"><i />Seu espaço</div></div>
        <div className="analytics-main"><div className="art-page-title"><div><small>Seu negócio, em perspectiva.</small><h4>Visão geral</h4></div><span>Este mês⌄</span></div>
          <div className="art-stats"><div><small>Receita total</small><strong>R$ 48.290</strong><span>↗ 18,6%</span></div><div><small>Visitantes</small><strong>12.840</strong><span>↗ 12,4%</span></div><div><small>Conversão</small><strong>4,28%</strong><span>↗ 2,1%</span></div></div>
          <div className="art-chart"><div className="chart-title">Crescimento <small>Últimos 6 meses</small></div><div className="chart-grid"><span>50k</span><span>25k</span><span>0</span></div><svg viewBox="0 0 400 120" preserveAspectRatio="none"><path d="M0 105 35 90 65 95 95 68 125 78 155 50 185 62 215 35 245 45 275 22 305 32 340 12 370 20 400 2V120H0Z" fill="var(--art-fill)" /><path d="M0 105 35 90 65 95 95 68 125 78 155 50 185 62 215 35 245 45 275 22 305 32 340 12 370 20 400 2" fill="none" stroke="var(--art-line)" strokeWidth="3" /></svg><div className="chart-months"><span>Jan</span><span>Fev</span><span>Mar</span><span>Abr</span><span>Mai</span><span>Jun</span></div></div>
          <div className="art-bottom-row"><span>Fontes de tráfego</span><b>Orgânico <i /></b><b>Direto <i /></b></div>
        </div>
      </div>}
      {variant === "music" && <div className="music-main">
        <div className="music-header"><span className="music-brand">f.</span><span>Descobrir</span><span>Sua biblioteca</span><span className="music-avatar">↗</span></div>
        <div className="music-hero"><div><small>Para ouvir sem pressa</small><h4>Encontre<br />seu ritmo.</h4><span className="music-cta">Explorar seleção <b>↗</b></span></div><div className="vinyl"><div><span>frequência<br />lado a</span></div></div></div>
        <div className="album-row"><div><i className="album-one" /><span>Entre o sol e o mar</span><small>Seleção da semana</small></div><div><i className="album-two" /><span>Depois das seis</span><small>Jazz & outras ideias</small></div><div><i className="album-three" /><span>Novos caminhos</span><small>Descobertas recentes</small></div></div>
      </div>}
      {variant === "editorial" && <div className="editorial-main"><div className="editorial-masthead"><span>entrelinhas</span><small>Histórias que ficam.</small></div><div className="editorial-nav"><span>Cultura</span><span>Ideias</span><span>Conversas</span><span>Sobre</span><b>Edição 01</b></div><div className="editorial-story"><div><small>Um olhar mais atento</small><h4>O espaço<br />entre uma<br /><em>ideia e outra.</em></h4><p>Sobre encontrar beleza no que quase passa despercebido.</p><span>Ler a história ↗</span></div><div className="editorial-picture"><i /><b /><span>um novo<br />ponto de vista</span></div></div><div className="editorial-bottom"><span>Palavras, encontros e outras descobertas.</span><span>01 — 2026</span></div></div>}
      </>}
    </div>
  </div>;
}

export function AboutArt({ locale }: { locale: Locale }) {
  return <div className="about-art" aria-label={getContent(locale).homeSections.artLabel} role="img">
    <div className="about-art-frame" />
    <div className="about-terminal"><div className="terminal-top"><span /><span /><span /><small>{locale === "en" ? "about-me.ts" : "um-pouco-sobre-mim.ts"}</small></div><div className="terminal-code"><span className="code-comment">{locale === "en" ? "// always in progress" : "// sempre em construção"}</span><br /><span className="code-purple">const</span> developer = {"{"}<br /><span className="code-indent">{locale === "en" ? "curiosity" : "curiosidade"}: <span className="code-orange">&quot;{locale === "en" ? "infinite" : "infinita"}&quot;</span>,</span><br /><span className="code-indent">{locale === "en" ? "focus" : "foco"}: <span className="code-orange">&quot;{locale === "en" ? "people" : "pessoas"}&quot;</span>,</span><br /><span className="code-indent">{locale === "en" ? "tools" : "ferramentas"}: [</span><br /><span className="code-indent-double">&quot;design&quot;, &quot;{locale === "en" ? "code" : "código"}&quot;,</span><br /><span className="code-indent-double">&quot;{locale === "en" ? "coffee" : "café"}&quot;</span><br /><span className="code-indent">],</span><br />{"}"};<br /><br /><span className="code-comment">{locale === "en" ? "// good ideas deserve" : "// boas ideias merecem"}</span><br /><span className="code-comment">{locale === "en" ? "// a great experience." : "// uma boa experiência."}</span><span className="terminal-cursor" /></div><div className="terminal-status"><span>● {locale === "en" ? "learning" : "aprendendo"}</span><span>UTF-8</span></div></div>
    <span className="about-art-caption">{locale === "en" ? "Between idea and interface." : "Entre a ideia e a interface."}</span>
  </div>;
}
