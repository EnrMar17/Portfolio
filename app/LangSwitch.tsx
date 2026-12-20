"use client";

import { Languages } from "lucide-react";
import { useEffect } from "react";
import { HOME, type Lang } from "./content";

const KEY = "lang";

const OPTIONS: { lang: Lang; label: string; name: string }[] = [
  { lang: "es", label: "ES", name: "Español" },
  { lang: "en", label: "EN", name: "English" },
];

export default function LangSwitch({ lang, aria }: { lang: Lang; aria: string }) {
  // El español es el idioma por defecto (/). Si el visitante ya eligió inglés antes, se respeta.
  useEffect(() => {
    if (lang !== "es") return;
    try {
      if (localStorage.getItem(KEY) === "en") window.location.replace(HOME.en + window.location.hash);
    } catch {}
  }, [lang]);

  return (
    <div
      role="group"
      aria-label={aria}
      className="flex items-center gap-1 rounded-full border border-accent/60 bg-panel p-1 shadow-[0_0_0_3px_color-mix(in_oklab,var(--color-accent)_15%,transparent)]"
    >
      <Languages className="ml-1.5 mr-0.5 h-4 w-4 text-accent" aria-hidden />
      {OPTIONS.map((o) => {
        const active = o.lang === lang;
        return (
          <a
            key={o.lang}
            href={HOME[o.lang]}
            hrefLang={o.lang}
            lang={o.lang}
            title={o.name}
            aria-label={o.name}
            aria-current={active ? "true" : undefined}
            onClick={(e) => {
              try {
                localStorage.setItem(KEY, o.lang);
              } catch {}
              if (active) return e.preventDefault();
              e.preventDefault();
              window.location.assign(HOME[o.lang] + window.location.hash);
            }}
            className={`rounded-full px-3 py-1 font-mono text-xs font-bold tracking-wider transition ${
              active ? "bg-accent text-background shadow" : "text-muted hover:bg-accent-soft hover:text-accent"
            }`}
          >
            {o.label}
          </a>
        );
      })}
    </div>
  );
}
