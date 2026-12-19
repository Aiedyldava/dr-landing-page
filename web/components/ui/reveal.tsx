"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function Reveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const node = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = node.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        if (document.documentElement.dataset.paused !== "true") el.classList.add("arrived");
        observer.disconnect();
      },
      { rootMargin: "0px 0px 24px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      ref={node}
      className={className}
      style={delay ? { animationDelay: delay + "ms" } : undefined}
    >
      {children}
    </div>
  );
}

export function Heading({ label, title }: { label: string; title: string }) {
  return (
    <Reveal className="chapter">
      <p className="eyeline">{label}</p>
      <h2>{title}</h2>
    </Reveal>
  );
}
