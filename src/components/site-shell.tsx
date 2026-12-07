"use client";

import Link from "./localized-link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Icon } from "./icon";
import { profile } from "@/lib/content";
import { getContent } from "@/lib/localized-content";
import { isLocale, switchLocale, type Locale } from "@/lib/i18n";

function useLocale(): Locale {
  const segment = usePathname().split("/")[1];
  return isLocale(segment) ? segment : "pt";
}

function LanguageSwitcher() {
  const pathname = usePathname();
  const locale = useLocale();
  return <nav className="language-switcher" aria-label={getContent(locale).navigation.language}>
    {(["pt", "en"] as const).map((target) => <a key={target} href={switchLocale(pathname, target)}
      lang={target === "pt" ? "pt-BR" : "en"} aria-label={target === "pt" ? "Português" : "English"}
      aria-current={target === locale ? "true" : undefined}
      onClick={(event) => {
        event.preventDefault();
        window.location.assign(switchLocale(`${window.location.pathname}${window.location.search}${window.location.hash}`, target));
      }}>{target.toUpperCase()}</a>)}
  </nav>;
}

function Logo() {
  return <span className="logo-mark" aria-hidden="true"><span>RC<span className="logo-dot">.</span></span></span>;
}

function SocialLinks() {
  const labels = getContent(useLocale()).shell;
  return <>
    <a href="https://github.com/RodrigoOBC/" aria-label={`GitHub — ${labels.sampleLink}`} target="_blank" rel="noreferrer"><Icon name="github" /></a>
    <a href="https://www.linkedin.com/in/rodrigo-cabral-0280b3121/" aria-label={`LinkedIn — ${labels.sampleLink}`} target="_blank" rel="noreferrer"><Icon name="linkedin" /></a>
    <Link href="/blog" aria-label={labels.readBlog}><Icon name="code" /></Link>
  </>;
}

export function SiteHeader() {
  const locale = useLocale();
  const labels = getContent(locale).navigation;
  const shell = getContent(locale).shell;
  const navigation = [
    { label: labels.about, href: "/#sobre" },
    { label: labels.experience, href: "/#experiencia" },
    { label: labels.projects, href: "/#projetos" },
    { label: labels.blog, href: "/blog" },
    { label: labels.contact, href: "/#contato" },
  ];
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    let previous = window.scrollY;
    const onScroll = () => {
      const current = window.scrollY;
      setScrolled(current > 30);
      if (Math.abs(current - previous) > 5) {
        setHidden(current > previous && current > 120);
        previous = current;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && dialog && !dialog.open) dialog.showModal();
    if (!open && dialog?.open) dialog.close();
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [open]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 769px)");
    const closeOnDesktop = () => { if (media.matches) setOpen(false); };
    media.addEventListener("change", closeOnDesktop);
    return () => media.removeEventListener("change", closeOnDesktop);
  }, []);

  function closeMenu() { setOpen(false); }

  return <>
    <a className="skip-link" href="#conteudo">{shell.skip}</a>
    <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${hidden && !open ? "is-hidden" : ""}`}>
      <Link href="/" className="logo-link" aria-label={`RodrigoOBC — ${shell.home}`}><Logo /></Link>
      <nav className="desktop-nav" aria-label={shell.mainNavigation}>
        {navigation.map((item) => <Link key={item.href} href={item.href} aria-current={item.href === pathname ? "page" : undefined}>{item.label}</Link>)}
        <Link className="button button-small" href="/curriculo">{labels.resume}</Link>
        <LanguageSwitcher />
      </nav>
      <button className="menu-toggle" onClick={() => setOpen(true)} aria-label={labels.openMenu} aria-expanded={open} aria-controls="mobile-menu"><span /><span /><span /></button>
    </header>
    <dialog ref={dialogRef} id="mobile-menu" className="mobile-menu" aria-labelledby="menu-title" onClose={closeMenu} onKeyDown={(event) => {
      if (event.key !== "Tab") return;
      const controls = [...event.currentTarget.querySelectorAll<HTMLButtonElement | HTMLAnchorElement>("button, a[href]")];
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }} onClick={(event) => { if (event.target === event.currentTarget) closeMenu(); }}>
      <div className="menu-panel">
        <div className="menu-top"><span id="menu-title">{shell.navigation}</span><button className="close-menu" aria-label={labels.closeMenu} onClick={closeMenu}>×</button></div>
        <nav aria-label={shell.mobileNavigation}>
          {navigation.map((item, index) => <Link key={item.href} href={item.href} onClick={closeMenu}><span className="menu-index">0{index + 1}</span>{item.label}</Link>)}
          <Link className="button" href="/curriculo" onClick={closeMenu}>{shell.viewResume}</Link>
        </nav>
        <LanguageSwitcher />
        <span className="menu-caption">{shell.menuCaption}</span>
      </div>
    </dialog>
  </>;
}

export function SiteRails() {
  const labels = getContent(useLocale()).shell;
  return <>
    <aside className="social-rail" aria-label={labels.socialLinks}><SocialLinks /><span className="rail-line" /></aside>
    <aside className="email-rail" aria-label={labels.contact}><a href={`mailto:${profile.email}`}>{profile.email}</a><span className="rail-line" /></aside>
  </>;
}

export function SiteFooter() {
  const labels = getContent(useLocale()).shell;
  return <footer className="site-footer">
    <div className="footer-socials"><SocialLinks /></div>
    <Link href="/" className="footer-brand">{labels.footer}</Link>
    <p>RodrigoOBC <span aria-hidden="true">/</span> {labels.demoPortfolio}</p>
    <p className="footer-note">{labels.footerNote}</p>
  </footer>;
}
