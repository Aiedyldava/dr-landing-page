"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

const MotionSettings = createContext({ paused: true, togglePause: () => {} });
export const useMotionSettings = () => useContext(MotionSettings);

export function MotionSettingsProvider({ children }: { children: ReactNode }) {
  const [paused, setPaused] = useState<boolean | null>(null);
  useEffect(() => {
    const query = matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      let stop = query.matches;
      try {
        stop ||= localStorage.getItem("aetheris-pause") === "yes";
      } catch {}
      setPaused(stop);
    }
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  useEffect(() => {
    if (paused !== null) document.documentElement.dataset.paused = String(paused);
  }, [paused]);
  // Stop the continuous CSS effects outside the viewport.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries)
          entry.target.toggleAttribute("data-offscreen", !entry.isIntersecting);
      },
      { rootMargin: "150px 0px" },
    );
    document.querySelectorAll("main>section").forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  function togglePause() {
    setPaused(!paused);
    try {
      localStorage.setItem("aetheris-pause", paused ? "no" : "yes");
    } catch {}
  }
  return (
    <MotionSettings.Provider value={{ paused: paused ?? true, togglePause }}>
      {children}
    </MotionSettings.Provider>
  );
}
