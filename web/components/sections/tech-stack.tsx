"use client";

import type { IconType } from "react-icons";
import {
  SiReact,
  SiNextdotjs,
  SiTypescript,
  SiTailwindcss,
  SiNodedotjs,
  SiNestjs,
  SiPython,
  SiFastapi,
  SiPostgresql,
  SiTensorflow,
  SiPytorch,
  SiScikitlearn,
  SiOpencv,
  SiHuggingface,
  SiGooglecloud,
  SiDocker,
  SiKubernetes,
  SiGithubactions,
  SiVercel,
  SiFlutter,
} from "react-icons/si";
import { useLanguage } from "@/components/providers/language-provider";
import { useState } from "react";
import { CaretDown } from "@phosphor-icons/react/dist/ssr";

type Tech = { name: string; Icon: IconType };

const groups: { name: string; items: Tech[] }[] = [
  {
    name: "Frontend",
    items: [
      { name: "React", Icon: SiReact },
      { name: "Next.js", Icon: SiNextdotjs },
      { name: "TypeScript", Icon: SiTypescript },
      { name: "Tailwind CSS", Icon: SiTailwindcss },
    ],
  },
  {
    name: "Backend",
    items: [
      { name: "Node.js", Icon: SiNodedotjs },
      { name: "NestJS", Icon: SiNestjs },
      { name: "Python", Icon: SiPython },
      { name: "FastAPI", Icon: SiFastapi },
      { name: "PostgreSQL", Icon: SiPostgresql },
    ],
  },
  {
    name: "AI & Machine Learning",
    items: [
      { name: "TensorFlow", Icon: SiTensorflow },
      { name: "PyTorch", Icon: SiPytorch },
      { name: "scikit-learn", Icon: SiScikitlearn },
      { name: "OpenCV", Icon: SiOpencv },
      { name: "Hugging Face", Icon: SiHuggingface },
    ],
  },
  {
    name: "Cloud & DevOps",
    items: [
      { name: "Google Cloud", Icon: SiGooglecloud },
      { name: "Docker", Icon: SiDocker },
      { name: "Kubernetes", Icon: SiKubernetes },
      { name: "GitHub Actions", Icon: SiGithubactions },
      { name: "Vercel", Icon: SiVercel },
    ],
  },
  {
    name: "Mobile & Desktop",
    items: [
      { name: "Flutter", Icon: SiFlutter },
      { name: "React Native", Icon: SiReact },
    ],
  },
];

const tech = groups.flatMap((group) => group.items);

function Tool({ item }: { item: Tech }) {
  return (
    <span className="tool">
      <item.Icon aria-hidden />
      {item.name}
    </span>
  );
}

export function TechStack() {
  const { t } = useLanguage();
  const [open, setOpen] = useState(false);
  return (
    <section id="teknologi" className="wrap technology">
      <div className="tool-head">
        <h2>{t.tech.title}</h2>
        <button
          type="button"
          className="text-link"
          aria-expanded={open}
          aria-controls="tool-list"
          onClick={() => setOpen(!open)}
        >
          {open ? t.tech.less : t.tech.all}
          <CaretDown size={16} weight="bold" />
        </button>
      </div>
      <div className="tool-window" hidden={open}>
        <div className="tool-track">
          {[0, 1].map((loop) => (
            <div key={loop} className="tool-line" aria-hidden={!!loop}>
              {tech.map((item) => (
                <Tool key={item.name} item={item} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div id="tool-list" className="tool-list" hidden={!open}>
        {groups.map((group) => (
          <div key={group.name}>
            <h3>{group.name}</h3>
            <div>
              {group.items.map((item) => (
                <Tool key={item.name} item={item} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
