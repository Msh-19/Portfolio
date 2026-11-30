"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_STORAGE_KEY as STORAGE_KEY } from "@/lib/head-scripts";

function applyTheme(dark: boolean) {
  const root = document.documentElement;
  // Skip colour transitions for the one frame the theme flips, so every
  // element changes together instead of fading at different speeds
  root.classList.add("theme-switching");
  root.classList.toggle("dark", dark);
  requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  // null until mounted: the server can't know the visitor's theme
  const [isDark, setIsDark] = useState<boolean | null>(null);

  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));

    // Follow OS changes only while the visitor hasn't picked a theme
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (e: MediaQueryListEvent) => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem(STORAGE_KEY);
      } catch {}
      if (saved) return;
      applyTheme(e.matches);
      setIsDark(e.matches);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const toggle = () => {
    const next = !isDark;
    applyTheme(next);
    setIsDark(next);
    try {
      localStorage.setItem(STORAGE_KEY, next ? "dark" : "light");
    } catch {}
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className={`inline-flex items-center justify-center rounded-full text-foreground/70 hover:text-foreground transition-colors ${className}`}
    >
      {/* Both icons render; CSS shows the right one so it's correct before hydration */}
      <Sun aria-hidden="true" className="w-4 h-4 hidden dark:block" />
      <Moon aria-hidden="true" className="w-4 h-4 dark:hidden" />
    </button>
  );
}
