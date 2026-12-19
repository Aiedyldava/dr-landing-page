"use client";

import { ArrowDown } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";
import { useLanguage } from "@/components/providers/language-provider";
import { portfolio } from "@/lib/content";

const marks = [
  ["pradina", 512, 512],
  ["p-chesslify", 553, 610],
  ["p-optiqc", 610, 610],
  ["p-pmi", 620, 320],
] as const;

export function TrustStrip() {
  const { t } = useLanguage();
  return (
    <div className="trusted">
      <div className="wrap trust-row">
        <span className="trust-title">{t.hero.clients}</span>
        <div className="clients">
          {marks.map(([brand, width, height], i) => (
            <a
              href={portfolio[i].url}
              target="_blank"
              rel="noopener noreferrer"
              className={"client " + brand}
              key={brand}
              aria-label={portfolio[i].name + ", " + t.projects.visit + " " + t.projects.newTab}
            >
              <Image
                loading="eager"
                alt=""
                src={"/studio/" + brand + ".webp"}
                width={width}
                height={height}
                unoptimized
              />
              {i !== 3 && portfolio[i].name}
            </a>
          ))}
        </div>
        <a className="circle down" href="#layanan" aria-label={t.hero.down}>
          <ArrowDown size={20} />
        </a>
      </div>
    </div>
  );
}
