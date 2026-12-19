"use client";

import { CaretDown, Check, GlobeHemisphereEast } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/providers/language-provider";

export function LanguageToggle() {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!box.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  return (
    <div
      ref={box}
      className="language"
      onBlur={(event) => {
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.stopPropagation();
          setOpen(false);
          trigger.current?.focus();
        }
      }}
    >
      <button
        ref={trigger}
        type="button"
        className="language-trigger"
        onClick={(e) => {
          e.currentTarget.focus({ preventScroll: true });
          setOpen(!open);
        }}
        aria-label={t.nav.language + ", " + lang.toUpperCase()}
        aria-expanded={open}
        aria-controls="languages"
      >
        <GlobeHemisphereEast size={19} />
        {lang.toUpperCase()}
        <CaretDown size={12} weight="bold" />
      </button>
      <div className="language-menu" id="languages" hidden={!open}>
        {(["id", "en"] as const).map((key) => (
          <button
            type="button"
            key={key}
            lang={key}
            aria-pressed={lang === key}
            onClick={() => {
              setLang(key);
              setOpen(false);
              trigger.current?.focus();
            }}
          >
            {key === "id" ? "Indonesia" : "English"}
            {lang === key && <Check weight="bold" />}
          </button>
        ))}
      </div>
    </div>
  );
}
