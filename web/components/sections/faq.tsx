"use client";

import { useState } from "react";
import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/providers/language-provider";
import { Heading, Reveal } from "@/components/ui/reveal";

export function Faq() {
  const {
    t: { faq },
  } = useLanguage();
  const [open, setOpen] = useState<number[]>([0]);
  function toggle(i: number) {
    setOpen((prev) => (prev.includes(i) ? prev.filter((item) => item !== i) : [...prev, i]));
  }

  return (
    <section id="faq" className="band">
      <div className="wrap faq-layout">
        <div className="faq-head">
          <Heading label={faq.label} title={faq.title} />
          <a href="#kontak" className="text-link">
            {faq.more}
            <ArrowUpRight weight="bold" size={16} />
          </a>
        </div>
        <Reveal className="questions" delay={75}>
          {faq.items.map(([question, answer], i) => (
            <div key={i} className="question">
              <h3>
                <button
                  type="button"
                  aria-expanded={open.includes(i)}
                  aria-controls={"answer-" + i}
                  onClick={() => toggle(i)}
                >
                  {question}
                  <span className="glyph" aria-hidden />
                </button>
              </h3>
              <div className="folding" id={"answer-" + i} aria-hidden={!open.includes(i)}>
                <div>
                  <p className="body-copy">{answer}</p>
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
