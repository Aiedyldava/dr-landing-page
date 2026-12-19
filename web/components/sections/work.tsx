"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Plus, X } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/providers/language-provider";
import { Heading, Reveal } from "@/components/ui/reveal";
import { portfolio, type Interest } from "@/lib/content";

const photos = ["iris", "chess", "machining", "outreach"];

function ProjectArt({ index }: { index: number }) {
  return (
    <span className={"work-photo photo-" + index} aria-hidden>
      <Image alt="" src={"/studio/" + photos[index] + ".webp"} fill unoptimized />
      <span className="print-overlay" />
      {index === 0 && (
        <span className="lens">
          <i />
          <i />
          <i />
        </span>
      )}
      {index === 1 && (
        <span className="chess-squares">
          {Array.from({ length: 12 }, (_, i) => (
            <i key={i} />
          ))}
        </span>
      )}
      {index === 2 && (
        <span className="frame-target">
          <i />
          <i />
        </span>
      )}
      {index === 3 && (
        <span className="ribbons">
          <i />
        </span>
      )}
    </span>
  );
}

function ProjectSite({ index }: { index: number }) {
  const {
    t: { projects },
  } = useLanguage();
  const { name, url } = portfolio[index];
  const domain = new URL(url).hostname.replace(/^www\./, "");
  return (
    <a className="project-site" href={url} target="_blank" rel="noopener noreferrer">
      <span className="sr-only">
        {projects.visit} {name},{" "}
      </span>
      {domain}
      <ArrowUpRight size={16} weight="bold" aria-hidden />
      <span className="sr-only"> {projects.newTab}</span>
    </a>
  );
}

export function Work({ onSelect }: { onSelect: (interest: Interest) => void }) {
  const {
    t: { projects },
  } = useLanguage();
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState(0);
  const current = projects.items[active];

  function show(index: number) {
    setActive(index);
    dialog.current?.showModal();
    dialog.current?.querySelector(".detail-layout")?.scrollTo(0, 0);
  }

  return (
    <section id="portofolio" className="band work">
      <div className="wrap">
        <Heading label={projects.label} title={projects.title} />
        <div className="work-grid">
          {projects.items.map((item, i) => (
            <Reveal key={i} delay={(i % 2) * 90}>
              <button
                id={"project-" + i}
                className="work-card"
                type="button"
                aria-haspopup="dialog"
                onClick={() => show(i)}
              >
                <ProjectArt index={i} />
                <span className="work-info">
                  <span className="work-text">
                    <strong>{portfolio[i].name}</strong>
                    <span>{item.title}</span>
                  </span>
                  <span className="circle">
                    <Plus size={21} aria-hidden />
                  </span>
                </span>
                <span className="sr-only">{projects.detail}</span>
              </button>
              <ProjectSite index={i} />
            </Reveal>
          ))}
        </div>
      </div>
      <dialog
        className="work-dialog"
        ref={dialog}
        aria-labelledby="detail-client"
        aria-describedby="detail-intro"
        onClick={(event) => {
          if (event.target !== event.currentTarget) return;
          const r = event.currentTarget.getBoundingClientRect();
          if (
            event.clientX < r.left ||
            event.clientX > r.right ||
            event.clientY < r.top ||
            event.clientY > r.bottom
          )
            event.currentTarget.close();
        }}
      >
        <button
          type="button"
          className="circle dismiss"
          aria-label={projects.close}
          onClick={() => dialog.current?.close()}
        >
          <X size={21} />
        </button>
        <div className="detail-layout" key={active}>
          <ProjectArt index={active} />
          <div className="detail-body">
            <p className="eyeline">{current.category}</p>
            <h2 id="detail-client" aria-live="polite">
              {portfolio[active].name}
            </h2>
            <ProjectSite index={active} />
            <p className="body-copy" id="detail-intro">
              {current.description}
            </p>
            {current.steps.length > 0 && (
              <ol>
                {current.steps.map((step, i) => (
                  <li key={step}>
                    <span aria-hidden>0{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            )}
            <a
              href="#kontak"
              className="pill blue"
              onClick={() => {
                onSelect(portfolio[active].interest);
                dialog.current?.close();
              }}
            >
              {projects.cta}
              <ArrowUpRight weight="bold" size={17} />
            </a>
            <button
              type="button"
              className="text-link"
              onClick={() => {
                setActive((active + 1) % portfolio.length);
                dialog.current?.querySelector("button")?.focus({ preventScroll: true });
              }}
            >
              {projects.next}
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </dialog>
    </section>
  );
}
