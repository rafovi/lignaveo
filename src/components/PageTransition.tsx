"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { gsap } from "gsap";
import { BASE } from "@/lib/asset";
import { GROUPS, SECTION_LABELS } from "@/data/site";

const stripBase = (p: string) => (BASE && p.startsWith(BASE) ? p.slice(BASE.length) || "/" : p);

function labelFor(path: string) {
  if (SECTION_LABELS[path]) return SECTION_LABELS[path];
  const parts = path.split("/").filter(Boolean);
  if (parts[0] === "catalog" && parts[1]) {
    const g = GROUPS.find((x) => x.slug === parts[1]);
    const s = g?.subs.find((x) => x.slug === parts[2]);
    return s?.label ?? g?.label ?? "Каталог меблів";
  }
  return SECTION_LABELS[`/${parts[0]}/`] ?? "";
}

/**
 * Перехід «Двері-купе»: дві графітові панелі виїжджають справа по двох напрямних
 * (задня проходить за передньою), у стику — профіль і назва розділу з розмірною лінією.
 * Відкриття — двері від'їжджають назад. Лише transform/opacity; при reduced-motion — звичайний перехід.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const root = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const a = el.querySelector(".pt__door--a");
    const b = el.querySelector(".pt__door--b");
    const center = el.querySelector(".pt__center");
    const label = el.querySelector(".pt__label");
    const line = el.querySelector(".pt__line");
    gsap.set(a, { xPercent: 202 });
    gsap.set(b, { xPercent: 101 });

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const link = (e.target as HTMLElement).closest("a");
      if (!link || link.target === "_blank" || link.hasAttribute("download")) return;
      const url = new URL(link.href, location.href);
      if (url.origin !== location.origin) return;
      const to = stripBase(url.pathname);
      if (to === stripBase(location.pathname)) return; // та сама сторінка (якорі, ?фільтри)
      e.preventDefault();
      e.stopPropagation();
      if (busy.current) return;
      busy.current = true;
      if (label) label.textContent = labelFor(to);
      el.classList.add("is-on");
      document.documentElement.classList.add("pt-busy");
      gsap
        .timeline({ onComplete: () => router.push(to + url.search + url.hash) })
        .fromTo(b, { xPercent: 101 }, { xPercent: 0, duration: 0.42, ease: "power3.inOut" })
        .fromTo(a, { xPercent: 202 }, { xPercent: 0, duration: 0.56, ease: "power3.inOut" }, 0.06)
        .fromTo(center, { opacity: 0 }, { opacity: 1, duration: 0.2 }, 0.42)
        .fromTo(line, { scaleX: 0 }, { scaleX: 1, duration: 0.32, ease: "power2.out" }, 0.42);
      window.setTimeout(() => busy.current && reveal(), 5000); // страховка
    };

    const reveal = () => {
      gsap
        .timeline({
          onComplete: () => {
            el.classList.remove("is-on");
            document.documentElement.classList.remove("pt-busy");
            busy.current = false;
          },
        })
        .to(center, { opacity: 0, duration: 0.18 }, 0.05)
        .to(a, { xPercent: 101, duration: 0.5, ease: "power3.inOut" }, 0.1)
        .to(a, { xPercent: 202, duration: 0.46, ease: "power3.in" }, 0.52)
        .to(b, { xPercent: 101, duration: 0.46, ease: "power3.in" }, 0.52);
    };
    (el as HTMLDivElement & { reveal?: () => void }).reveal = reveal;

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router]);

  // Нова сторінка відмалювалась — відчиняємо
  useEffect(() => {
    const el = root.current as (HTMLDivElement & { reveal?: () => void }) | null;
    if (el && busy.current) requestAnimationFrame(() => el.reveal?.());
  }, [pathname]);

  return (
    <div ref={root} className="pt" aria-hidden="true">
      <div className="pt__door pt__door--a">
        <i className="pt__handle" />
      </div>
      <div className="pt__door pt__door--b">
        <i className="pt__handle" />
      </div>
      <div className="pt__center">
        <span className="pt__line" />
        <span className="pt__label" />
      </div>
    </div>
  );
}
