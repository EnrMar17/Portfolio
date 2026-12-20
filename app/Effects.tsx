"use client";

import { useEffect } from "react";

/**
 * Efectos de la página, en un solo componente para cargar poco JavaScript:
 * - [data-reveal]: aparece con un deslizamiento al entrar en pantalla.
 * - [data-count]: el número cuenta desde 0 la primera vez que se ve.
 * - .spotlight: guarda la posición del cursor en --mx/--my para el brillo.
 * Sin JavaScript, o con movimiento reducido, todo se ve en su estado final.
 */
export default function Effects() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const root = document.documentElement;

    const onMove = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest<HTMLElement>(".spotlight");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    if (reduced || !("IntersectionObserver" in window)) {
      return () => document.removeEventListener("pointermove", onMove);
    }

    const show = (el: HTMLElement) => {
      el.classList.add("shown");
      window.setTimeout(() => el.classList.add("settled"), 1200);
    };

    const countUp = (el: HTMLElement) => {
      const final = el.dataset.count ?? el.textContent ?? "";
      const m = final.match(/^(\d+(?:\.\d+)?)(.*)$/);
      if (!m) return;
      const target = parseFloat(m[1]);
      const decimals = m[1].includes(".") ? m[1].split(".")[1].length : 0;
      const suffix = m[2];
      const start = performance.now();
      const dur = 1200;
      const tick = (now: number) => {
        const k = Math.min((now - start) / dur, 1);
        const eased = 1 - Math.pow(1 - k, 3);
        el.textContent = (target * eased).toFixed(decimals) + suffix;
        if (k < 1) requestAnimationFrame(tick);
        else el.textContent = final;
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          io.unobserve(el);
          if (el.hasAttribute("data-count")) countUp(el);
          else show(el);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    // Lo que ya está en pantalla al cargar se marca de inmediato para que no parpadee.
    const vh = window.innerHeight;
    document.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
      if (el.getBoundingClientRect().top < vh) show(el);
      else io.observe(el);
    });
    root.classList.add("reveal-ready");
    document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => io.observe(el));

    return () => {
      io.disconnect();
      document.removeEventListener("pointermove", onMove);
    };
  }, []);

  return null;
}
