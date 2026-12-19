"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, List, X } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/providers/language-provider";
import { Logo } from "@/components/ui/logo";
import { LanguageToggle } from "@/components/ui/language-toggle";

export function Nav() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const [raised, setRaised] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll("main section[id]"));
    const onScroll = () => {
      setRaised(window.scrollY > 20);
      setActive(sections.filter((item) => item.getBoundingClientRect().top <= 130).at(-1)?.id || "");
    };
    const onResize = () => {
      if (innerWidth >= 960) setOpen(false);
      onScroll();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
  }, []);
  const links = t.nav.links.map((item) => (
    <a
      key={item.id}
      href={"#" + item.id}
      aria-current={item.id === active ? "location" : undefined}
      onClick={() => setOpen(false)}
    >
      {item.label}
    </a>
  ));
  return (
    <>
      <a className="skip" href="#main">
        {t.skip}
      </a>
      <header
        data-raised={raised || open}
        className="masthead"
        onKeyDown={(event) => {
          if (event.key === "Escape" && open) {
            setOpen(false);
            toggle.current?.focus();
          }
        }}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget))
            setOpen(false);
        }}
      >
        <div className="wrap navigation">
          <a className="home" aria-label="Aetheris" href="#top" onClick={() => setOpen(false)}>
            <Logo />
          </a>
          <nav className="wide-nav" aria-label={t.nav.name}>
            {links}
          </nav>
          <div className="nav-actions">
            <LanguageToggle />
            <a href="#kontak" className="pill solid nav-cta">
              {t.nav.cta}
              <ArrowUpRight size={17} weight="bold" />
            </a>
            <button
              ref={toggle}
              type="button"
              className="mobile-switch"
              aria-label={open ? t.nav.close : t.nav.menu}
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={(e) => {
                e.currentTarget.focus({ preventScroll: true });
                setOpen(!open);
              }}
            >
              {open ? <X size={24} /> : <List size={25} />}
            </button>
          </div>
        </div>
        <nav id="mobile-menu" className="mobile-nav" hidden={!open} aria-label={t.nav.name}>
          <div className="wrap">
            {links}
            <a href="#kontak" className="pill solid" onClick={() => setOpen(false)}>
              {t.nav.cta}
              <ArrowUpRight size={17} />
            </a>
          </div>
        </nav>
      </header>
      {open && <div className="menu-veil" aria-hidden onClick={() => setOpen(false)} />}
    </>
  );
}
