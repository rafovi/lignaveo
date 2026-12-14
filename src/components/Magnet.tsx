"use client";

import { useEffect } from "react";

const SEL = ".btn--lime, .btn--dark, .nextl__go, .header__cta";

/**
 * «Магнітні» кнопки: головні кнопки трохи тягнуться за курсором (лише мишка, без reduced-motion).
 * Зсуваємо через CSS-властивість translate, щоб не конфліктувати з transform самих кнопок.
 */
export function Magnet() {
  useEffect(() => {
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cur: HTMLElement | null = null;
    const reset = (el: HTMLElement) => {
      el.style.translate = "";
    };
    const move = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.(SEL) as HTMLElement | null;
      if (cur && cur !== el) {
        reset(cur);
        cur = null;
      }
      if (!el) return;
      cur = el;
      const r = el.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height / 2);
      el.style.translate = `${(dx * 0.18).toFixed(1)}px ${(dy * 0.3).toFixed(1)}px`;
    };
    const leave = () => {
      if (cur) reset(cur);
      cur = null;
    };
    document.addEventListener("pointermove", move, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      document.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);
  return null;
}
