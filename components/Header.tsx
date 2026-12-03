"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { Logo } from "./Logo";
import { useLanguage } from "./LanguageProvider";
import { mainNavigation, moreNavigation } from "@/lib/navigation";

export default function Header() {
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();
  const [open, setOpen] = useState<"more" | "mobile" | null>(null);
  const header = useRef<HTMLElement>(null);
  const more = useRef<HTMLButtonElement>(null);
  const mobile = useRef<HTMLButtonElement>(null);
  const en = language === "en";
  const label = en ? 2 : 1;

  useEffect(() => {
    if (!open) return;
    function onPointer(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) setOpen(null);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") {
        (open === "mobile" ? mobile : more).current?.focus();
        setOpen(null);
      }
    }
    function close() { setOpen(null); }
    const breakpoint = window.matchMedia("(min-width: 1120px)");
    breakpoint.addEventListener("change", close);
    window.addEventListener("popstate", close);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      breakpoint.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  if (pathname === "/verificacion" || pathname.startsWith("/host99") || pathname.startsWith("/admin")) return null;
  function navLink(item: readonly [string, string, string]) {
    return <Link key={item[0]} href={item[0]} onClick={() => setOpen(null)} aria-current={pathname === item[0] ? "page" : undefined}>{item[label]}</Link>;
  }
  return <header ref={header} className="site-header" id="bwp-header"
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(null); }}>
    <a className="skip-content" href="#site-content">{en ? "Skip to content" : "Saltar al contenido"}</a>
    <div className="header-inner">
      <Link href="/" aria-label={en ? "BWP Software home" : "BWP Software, inicio"} onClick={() => setOpen(null)}><Logo iconSize={40} /></Link>
      <nav className="desktop-navigation" aria-label={en ? "Main navigation" : "Navegación principal"}>
        {mainNavigation.map(navLink)}
        <button type="button" ref={more} aria-expanded={open === "more"} aria-controls="capability-menu" onClick={() => setOpen(open === "more" ? null : "more")}>
          {en ? "Explore" : "Explorar"} <ChevronDown size={14} aria-hidden="true" />
        </button>
      </nav>
      <div className="header-actions">
        <div className="language-switch" role="group" aria-label={en ? "Language" : "Idioma"}>
          {(["es", "en"] as const).map(locale => <button type="button" key={locale} lang={locale} aria-pressed={locale === language}
            aria-label={locale === "en" ? "English" : "Español"} onClick={() => setLanguage(locale)}>{locale.toUpperCase()}</button>)}
        </div>
        <Link href="/contacto" className="header-contact" onClick={() => setOpen(null)}>{en ? "Contact us" : "Contacto"}</Link>
        <button ref={mobile} className="menu-toggle" aria-label={open === "mobile" ? (en ? "Close navigation" : "Cerrar menú") : (en ? "Open navigation" : "Abrir menú")}
          aria-expanded={open === "mobile"} aria-controls="mobile-navigation" onClick={() => setOpen(open === "mobile" ? null : "mobile")}>
          {open === "mobile" ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>
    </div>
    {open === "more" && <nav className="capability-menu" id="capability-menu" aria-label={en ? "Explore BWP" : "Explorar BWP"}>{moreNavigation.map(navLink)}</nav>}
    {open === "mobile" && <nav className="mobile-navigation" id="mobile-navigation" aria-label={en ? "Main navigation" : "Navegación principal"}>
      <Link href="/" onClick={() => setOpen(null)}>{en ? "Home" : "Inicio"}</Link>
      {mainNavigation.map(navLink)}
      <details><summary>{en ? "Explore" : "Explorar"}</summary><div>{moreNavigation.map(navLink)}</div></details>
      <Link href="/contacto" onClick={() => setOpen(null)}>{en ? "Contact us" : "Contacto"}</Link>
    </nav>}
  </header>;
}
