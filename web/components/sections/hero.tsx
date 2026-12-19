"use client";

import { ArrowDown, ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/providers/language-provider";
import { Sculpture } from "@/components/scene/sculpture";

export function Hero() {
  const {
    t: { hero },
    lang,
  } = useLanguage();
  return (
    <section id="top" className="hero">
      <div className="wrap hero-layout">
        <div className="hero-copy">
          <div className="hero-kicker">
            <i aria-hidden />
            {hero.tag}
            <span aria-hidden />
            Jakarta, ID
          </div>
          <h1 key={lang}>
            {hero.title.map((line, i) => (
              <span className="line-mask" key={line}>
                <span className={"hero-line line-" + i}>{line}</span>{" "}
              </span>
            ))}
          </h1>
          <p>{hero.subtitle}</p>
          <div className="hero-actions">
            <a href="#kontak" className="pill blue">
              {hero.primary}
              <ArrowUpRight size={19} weight="bold" />
            </a>
            <a href="#portofolio" className="pill outline">
              {hero.secondary}
              <ArrowDown size={18} weight="bold" />
            </a>
          </div>
        </div>
        <Sculpture />
      </div>
    </section>
  );
}
