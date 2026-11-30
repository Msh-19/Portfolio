"use client";

import { useEffect, useState } from "react";
import { Noto_Naskh_Arabic, Noto_Serif_Ethiopic } from "next/font/google";
import { INTRO_STORAGE_KEY as STORAGE_KEY } from "@/lib/head-scripts";

// Instrument Serif has no Arabic or Ethiopic glyphs; without these the two
// words would fall back to whatever system font the visitor happens to have
const arabic = Noto_Naskh_Arabic({ subsets: ["arabic"], weight: "400" });
const ethiopic = Noto_Serif_Ethiopic({ subsets: ["ethiopic"], weight: "400" });

const greetings = [
  { text: "Hello", lang: "en", className: "font-display" },
  { text: "مرحبا", lang: "ar", dir: "rtl" as const, className: arabic.className },
  { text: "ሰላም", lang: "am", className: ethiopic.className },
  { text: "Bonjour", lang: "fr", className: "font-display" },
];

const DONE_EVENT = "intro:done";

/**
 * Runs `callback` once the intro has finished, or right away if it isn't
 * showing (already seen this session). Returns a cleanup function.
 */
export function onIntroDone(callback: () => void) {
  if ("introSeen" in document.documentElement.dataset) {
    callback();
    return () => {};
  }
  window.addEventListener(DONE_EVENT, callback, { once: true });
  return () => window.removeEventListener(DONE_EVENT, callback);
}

export function IntroScreen() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"words" | "exit" | "done">("words");

  useEffect(() => {
    const root = document.documentElement;
    if ("introSeen" in root.dataset) {
      setPhase("done");
      return;
    }

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = reduceMotion ? 550 : 450;
    const exitStart = greetings.length * step + 250;
    const exitLength = reduceMotion ? 300 : 800;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timers = greetings.slice(1).map((_, i) => setTimeout(() => setIndex(i + 1), (i + 1) * step));
    timers.push(setTimeout(() => setPhase("exit"), exitStart));
    timers.push(
      setTimeout(() => {
        document.body.style.overflow = previousOverflow;
        try {
          sessionStorage.setItem(STORAGE_KEY, "1");
        } catch {}
        root.dataset.introSeen = "";
        window.dispatchEvent(new Event(DONE_EVENT));
        setPhase("done");
      }, exitStart + exitLength)
    );

    return () => {
      timers.forEach(clearTimeout);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (phase === "done") return null;

  const greeting = greetings[index];

  return (
    <div
      id="intro"
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-foreground text-background transition-[transform,opacity] duration-[800ms] ease-[cubic-bezier(0.76,0,0.24,1)] motion-reduce:duration-300 ${
        phase === "exit" ? "-translate-y-full motion-reduce:translate-y-0 motion-reduce:opacity-0" : ""
      }`}
    >
      {/* dir="ltr" on the row keeps the dot on the left; only the word
          itself takes the language's direction */}
      <p
        key={greeting.lang}
        dir="ltr"
        className={`intro-word flex items-center gap-4 text-[clamp(3rem,10vw,7rem)] leading-none ${greeting.className}`}
      >
        <span className="w-2.5 h-2.5 rounded-full bg-background/70 shrink-0" />
        <span lang={greeting.lang} dir={greeting.dir}>
          {greeting.text}
        </span>
      </p>
    </div>
  );
}
