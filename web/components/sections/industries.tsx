"use client";

import {
  Factory,
  GraduationCap,
  Heartbeat,
  Storefront,
  Truck,
  Bank,
} from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/providers/language-provider";
import { Heading, Reveal } from "@/components/ui/reveal";

const symbols = [Heartbeat, Factory, GraduationCap, Bank, Storefront, Truck];

export function Industries() {
  const {
    t: { industries },
  } = useLanguage();
  return (
    <section id="industri" className="wrap band industries">
      <Heading label={industries.label} title={industries.title} />
      <div className="sector-list">
        {industries.items.map(([name, example], i) => {
          const Symbol = symbols[i];
          return (
            <Reveal className="sector" key={name} delay={(i % 3) * 70}>
              <Symbol size={37} weight="duotone" aria-hidden />
              <div>
                <h3>{name}</h3>
                <p>{example}</p>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
