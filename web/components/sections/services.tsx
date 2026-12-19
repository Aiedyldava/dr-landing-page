"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, Check } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/providers/language-provider";
import { ServiceDemo } from "@/components/mockups/service-demo";
import { Heading, Reveal } from "@/components/ui/reveal";
import { serviceIds, type Interest } from "@/lib/content";

export function Services({ onSelect }: { onSelect: (service: Interest) => void }) {
  const {
    t: { services },
  } = useLanguage();
  const [active, setActive] = useState(0);
  const [expanded, setExpanded] = useState(true);
  const list = useRef<HTMLDivElement>(null);
  function choose(i: number) {
    if (active === i && expanded) {
      setExpanded(false);
      return;
    }
    setExpanded(true);
    setActive(i);
    if (matchMedia("(max-width: 820px)").matches) {
      requestAnimationFrame(() => {
        const button = list.current?.querySelectorAll("button")[i];
        button?.scrollIntoView({ block: "start" });
      });
    }
  }

  return (
    <section id="layanan" className="wrap band services">
      <Heading label={services.label} title={services.title} />
      <Reveal className="service-body" delay={100}>
        <div className="service-list" ref={list}>
          {serviceIds.map((id, i) => {
            const service = services.items[id];
            const open = active === i && expanded;
            return (
              <div key={id} className="service-item" data-active={open}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={"service-" + i}
                    onClick={() => choose(i)}
                  >
                    <span className="service-num" aria-hidden>
                      0{i + 1}
                    </span>
                    {service.name}
                    <span className="glyph" aria-hidden />
                  </button>
                </h3>
                <div className="folding" id={"service-" + i} aria-hidden={!open} inert={!open}>
                  <div>
                    <div className="service-description">
                      <p className="body-copy">{service.body}</p>
                      <ul>
                        {service.features.map((point) => (
                          <li key={point}>
                            <Check weight="bold" size={15} />
                            {point}
                          </li>
                        ))}
                      </ul>
                      <a className="text-link" href="#kontak" onClick={() => onSelect(id)}>
                        {services.cta}
                        <ArrowUpRight weight="bold" size={16} />
                      </a>
                    </div>
                  </div>
                </div>
                {active === i && <ServiceDemo service={id} />}
              </div>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
