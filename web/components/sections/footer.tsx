"use client";

import { ArrowUp, Pause, Play } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/providers/language-provider";
import { useMotionSettings } from "@/components/providers/motion-settings";
import { Logo } from "@/components/ui/logo";
import { info } from "@/lib/content";

export function Footer() {
  const { t, lang } = useLanguage();
  const { paused, togglePause } = useMotionSettings();
  const links = [
    ...t.nav.links,
    { id: "industri", label: t.industries.label },
    { id: "teknologi", label: t.tech.label },
  ];
  const motion = paused
    ? lang === "id"
      ? "Putar animasi"
      : "Play animations"
    : lang === "id"
      ? "Jeda animasi"
      : "Pause animations";
  return (
    <footer>
      <div className="wrap">
        <div className="footer-nav">
          <a href="#top">
            <Logo tone="white" />
          </a>
          <nav aria-label={lang === "id" ? "Navigasi bawah" : "Footer navigation"}>
            {links.map((link) => (
              <a href={"#" + link.id} key={link.id}>
                {link.label}
              </a>
            ))}
          </nav>
          <a
            className="circle back-top"
            href="#top"
            aria-label={t.contact.back}
            title={t.contact.back}
          >
            <ArrowUp size={20} weight="bold" />
          </a>
        </div>
        <div className="colophon">
          <span>
            © {new Date().getFullYear()} {info.legalName}
          </span>
          <button type="button" onClick={togglePause}>
            {paused ? <Play weight="fill" size={13} /> : <Pause weight="fill" size={13} />}
            {motion}
          </button>
        </div>
      </div>
    </footer>
  );
}
