"use client";

import { useEffect } from "react";
import { HOME, type Lang } from "./content";

const KEY = "lang";

export default function LangSwitch({ lang, label, aria }: { lang: Lang; label: string; aria: string }) {
  const target: Lang = lang === "en" ? "es" : "en";

  // First visit to the English page from a Spanish-speaking browser: switch to /es,
  // unless the visitor already chose a language with this button.
  useEffect(() => {
    if (lang !== "en") return;
    try {
      if (localStorage.getItem(KEY)) return;
    } catch {
      return;
    }
    const preferred = navigator.languages?.[0] ?? navigator.language ?? "";
    if (preferred.toLowerCase().startsWith("es")) {
      window.location.replace(HOME.es + window.location.hash);
    }
  }, [lang]);

  return (
    <a
      href={HOME[target]}
      hrefLang={target}
      lang={target}
      aria-label={aria}
      title={aria}
      onClick={(e) => {
        try {
          localStorage.setItem(KEY, target);
        } catch {}
        e.preventDefault();
        window.location.assign(HOME[target] + window.location.hash);
      }}
      className="rounded-lg border border-line px-2.5 py-1.5 font-mono text-xs font-bold tracking-wider text-muted transition hover:border-accent hover:text-accent"
    >
      {label}
    </a>
  );
}
