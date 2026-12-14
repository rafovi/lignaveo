"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { getLenis, scrollToTarget, setLenis } from "@/lib/scroll";

gsap.registerPlugin(ScrollTrigger);

/**
 * Инерционная прокрутка Lenis, связанная с GSAP ScrollTrigger.
 * Только для мыши/тачпада (на сенсорных экранах — родная прокрутка), не включается при reduced-motion.
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (reduce || !fine) return;

    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, smoothWheel: true, syncTouch: false, autoRaf: false });
    setLenis(lenis);
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (t: number) => lenis.raf(t * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      setLenis(null);
    };
  }, []);

  // Якоря на текущей странице — плавно
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement).closest("a");
      if (!a || a.target === "_blank") return;
      const url = new URL(a.href, location.href);
      if (url.origin !== location.origin || !url.hash) return;
      if (url.pathname.replace(/\/$/, "") !== location.pathname.replace(/\/$/, "")) return;
      const el = document.querySelector(decodeURIComponent(url.hash));
      if (!el) return;
      e.preventDefault();
      history.replaceState(null, "", url.hash);
      scrollToTarget(el as HTMLElement);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Новая страница — наверх (или к якорю из адреса)
  useEffect(() => {
    const hash = location.hash;
    if (hash) {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          const el = document.querySelector(decodeURIComponent(hash));
          if (el) scrollToTarget(el as HTMLElement, true);
        }),
      );
    } else {
      getLenis()?.scrollTo(0, { immediate: true, force: true });
      window.scrollTo(0, 0);
    }
  }, [pathname]);

  return null;
}
