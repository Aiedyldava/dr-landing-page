"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ArrowsLeftRight, Pause, Play } from "@phosphor-icons/react/dist/ssr";
import { useLanguage } from "@/components/providers/language-provider";
import { useMotionSettings } from "@/components/providers/motion-settings";

export function Sculpture() {
  const { lang } = useLanguage();
  const { paused, togglePause } = useMotionSettings();
  const element = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const id = lang === "id";
  const animationLabel = paused
    ? id
      ? "Putar animasi"
      : "Play animations"
    : id
      ? "Jeda animasi"
      : "Pause animations";
  useEffect(() => {
    if (paused || !window.WebGL2RenderingContext) return;
    let mounted = true;
    let dispose: (() => void) | undefined;
    import("./renderer")
      .then(({ mountScene }) => {
        if (!mounted || !element.current) return;
        dispose = mountScene(element.current, setReady);
      })
      .catch(() => setReady(false));
    return () => {
      mounted = false;
      dispose?.();
      setReady(false);
    };
  }, [paused]);

  return (
    <div className="sculpture">
      <div className="sky" aria-hidden>
        <div className="orbit orbit-large">
          <i />
        </div>
        <div className="orbit orbit-small">
          <i />
        </div>
        <span className="moon moon-mint" />
        <span className="moon moon-blue" />
        <span className="moon moon-tiny" />
        <span className="glint" />
        <span className="glint glint-second" />
        <div className="art-shadow" />
      </div>
      <div className="model" data-ready={ready}>
        <Image alt="" src="/studio/mark.webp" width="1800" height="1580" preload unoptimized />
        <canvas
          ref={element}
          role={ready ? "button" : undefined}
          aria-hidden={!ready}
          tabIndex={ready ? 0 : -1}
          aria-label={id ? "Putar logo Aetheris 3D" : "Spin the 3D Aetheris logo"}
        />
      </div>
      <div className="scene-controls">
        {ready && (
          <span>
            <ArrowsLeftRight size={16} aria-hidden />
            {id ? "Geser untuk memutar" : "Drag to spin"}
          </span>
        )}
        <button
          type="button"
          aria-label={animationLabel}
          title={animationLabel}
          onClick={togglePause}
        >
          {paused ? <Play size={14} weight="fill" /> : <Pause size={14} weight="fill" />}
        </button>
      </div>
    </div>
  );
}
