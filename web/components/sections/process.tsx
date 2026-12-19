"use client";

import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useTransform } from "motion/react";
import { useLanguage } from "@/components/providers/language-provider";
import { useMotionSettings } from "@/components/providers/motion-settings";
import { Heading, Reveal } from "@/components/ui/reveal";

export function Process() {
  const {
    t: { process },
  } = useLanguage();
  const { paused } = useMotionSettings();
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ["start 55%", "end 55%"] });
  const turn = useTransform(scrollYProgress, [0, 1], [-14, 16]);
  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    setActive(Math.min(Math.floor(progress * process.steps.length), process.steps.length - 1));
  });

  return (
    <section id="cara-kerja" className="band method">
      <div className="wrap method-layout">
        <div className="method-intro">
          <Heading label={process.label} title={process.title} />
          <p className="body-copy">{process.body}</p>
          <div className="blueprint" aria-hidden>
            <motion.div className="layers" style={{ rotateY: paused ? 0 : turn }}>
              {process.steps.map(([step], i) => (
                <span
                  key={step}
                  className="sheet"
                  data-lit={i === active && !paused}
                  style={{ top: i * 17 + "%", zIndex: 5 - i }}
                >
                  <i />
                </span>
              ))}
            </motion.div>
          </div>
        </div>
        <ol ref={list} className="steps">
          <li className="rail" aria-hidden>
            <motion.div style={{ scaleY: paused ? 1 : scrollYProgress }} />
          </li>
          {process.steps.map(([name, body], i) => (
            <li className="step" key={name} data-past={i <= active || paused}>
              <span className="step-index" aria-hidden>
                0{i + 1}
              </span>
              <Reveal>
                <h3>{name}</h3>
                <p className="body-copy">{body}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
