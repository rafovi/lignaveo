"use client";

import { useEffect, useRef, useState } from "react";

/** Горизонтальний ряд (вкладки, чіпи) без смуги прокрутки: стрілки з'являються, лише коли є куди гортати. */
export function ScrollRow({ children, className, label }: { children: React.ReactNode; className?: string; label: string }) {
  const row = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ l: false, r: false });

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const upd = () => setEdge({ l: el.scrollLeft > 2, r: el.scrollLeft + el.clientWidth < el.scrollWidth - 2 });
    upd();
    el.addEventListener("scroll", upd, { passive: true });
    const ro = new ResizeObserver(upd);
    ro.observe(el);
    Array.from(el.children).forEach((c) => ro.observe(c));
    return () => {
      el.removeEventListener("scroll", upd);
      ro.disconnect();
    };
  }, []);

  const go = (d: 1 | -1) => row.current?.scrollBy({ left: d * row.current.clientWidth * 0.7, behavior: "smooth" });

  return (
    <div className={`srow${edge.l ? " has-l" : ""}${edge.r ? " has-r" : ""}${className ? " " + className : ""}`}>
      <button type="button" className="srow__arrow srow__arrow--l" aria-label={`${label}: гортати ліворуч`} tabIndex={-1} onClick={() => go(-1)}>
        <span className="btn__arrow" aria-hidden="true" />
      </button>
      <div className="srow__in" ref={row}>
        {children}
      </div>
      <button type="button" className="srow__arrow srow__arrow--r" aria-label={`${label}: гортати праворуч`} tabIndex={-1} onClick={() => go(1)}>
        <span className="btn__arrow" aria-hidden="true" />
      </button>
    </div>
  );
}
