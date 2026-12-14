"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { PROJECTS, PROJECT_TYPES, projectHref } from "@/data/projects";
import { Photo } from "@/components/Photo";
import { SecHead } from "./Sections";

gsap.registerPlugin(ScrollTrigger);

/**
 * Проєкти горизонтальною стрічкою.
 * ПК (миша, без reduced-motion): розділ «липне», стрічка їде вбік під час прокрутки сторінки;
 * висота розділу рахується з ширини стрічки (ResizeObserver). Телефон — звичайне гортання пальцем.
 */
export function ProjectsRibbon() {
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [mode, setMode] = useState<"native" | "pin">("native");
  const [edges, setEdges] = useState({ l: false, r: true });

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 900px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const apply = () => setMode(mq.matches ? "pin" : "native");
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);

  useEffect(() => {
    const sec = root.current;
    const t = track.current;
    if (!sec || !t || mode !== "pin") return;
    let dist = 0;
    const measure = () => {
      dist = Math.max(0, t.scrollWidth - t.clientWidth);
      sec.style.setProperty("--ribbon-h", `${dist}px`);
      ScrollTrigger.refresh();
    };
    const tween = gsap.to(t, {
      x: () => -dist,
      ease: "none",
      scrollTrigger: {
        trigger: sec,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.6,
        invalidateOnRefresh: true,
        onUpdate: (st) => bar.current && (bar.current.style.transform = `scaleX(${st.progress})`),
      },
    });
    const ro = new ResizeObserver(measure);
    ro.observe(t);
    ro.observe(document.documentElement);
    measure();
    return () => {
      ro.disconnect();
      tween.scrollTrigger?.kill();
      tween.kill();
      gsap.set(t, { clearProps: "transform" });
      sec.style.removeProperty("--ribbon-h");
    };
  }, [mode]);

  // стрілки для звичайного гортання (видно, лише коли є куди гортати)
  useEffect(() => {
    const t = track.current;
    if (!t || mode !== "native") return;
    const upd = () => {
      setEdges({ l: t.scrollLeft > 4, r: t.scrollLeft + t.clientWidth < t.scrollWidth - 4 });
      if (bar.current) bar.current.style.transform = `scaleX(${t.scrollLeft / Math.max(1, t.scrollWidth - t.clientWidth)})`;
    };
    upd();
    t.addEventListener("scroll", upd, { passive: true });
    const ro = new ResizeObserver(upd);
    ro.observe(t);
    return () => {
      t.removeEventListener("scroll", upd);
      ro.disconnect();
    };
  }, [mode]);

  const nudge = (dir: 1 | -1) => {
    const t = track.current;
    if (!t) return;
    const card = t.querySelector("li");
    t.scrollBy({ left: dir * ((card?.clientWidth ?? 400) + 24), behavior: "smooth" });
  };

  return (
    <section ref={root} className={`sec ribbon ribbon--${mode}`} aria-labelledby="ribbon-h">
      <div className="ribbon__sticky">
        <div className="wrap ribbon__head">
          <SecHead
            n="02"
            label="Проєкти"
            title="Зроблено для конкретних людей"
            link={{ href: "/projects/", label: "Усі проєкти" }}
            dark
          />
          <span id="ribbon-h" className="sr-only">Наші проєкти</span>
        </div>
        <div className="ribbon__viewport">
          <ul ref={track} className="ribbon__track">
            {PROJECTS.map((p, i) => (
              <li key={p.slug} className={`ribbon__card${i % 3 === 1 ? " ribbon__card--low" : ""}`}>
                <Link href={projectHref(p)} className="ribbon__link">
                  <Photo name={p.cover} alt={p.title} sizes="(max-width: 899px) 82vw, 34vw" className="ribbon__photo" />
                  <span className="ribbon__meta mono">
                    <span>{String(i + 1).padStart(2, "0")}</span>
                    <span>{PROJECT_TYPES.find((t) => t.id === p.type)?.label}</span>
                    <span>{p.year}</span>
                  </span>
                  <span className="ribbon__title t-3">{p.title}</span>
                  <span className="ribbon__place">{p.place} · {p.area}</span>
                </Link>
              </li>
            ))}
            <li className="ribbon__card ribbon__card--more">
              <Link href="/projects/" className="ribbon__more">
                <span className="t-3">Усі проєкти</span>
                <span className="mono">{PROJECTS.length} інтер&apos;єрів · фільтр за типом</span>
                <span className="btn__arrow" aria-hidden="true" />
              </Link>
            </li>
          </ul>
          {mode === "native" && (
            <div className="ribbon__arrows">
              <button type="button" className="ribbon__arrow" aria-label="Попередні проєкти" disabled={!edges.l} onClick={() => nudge(-1)}>
                <span className="btn__arrow" aria-hidden="true" />
              </button>
              <button type="button" className="ribbon__arrow" aria-label="Наступні проєкти" disabled={!edges.r} onClick={() => nudge(1)}>
                <span className="btn__arrow" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
        <div className="wrap ribbon__progress" aria-hidden="true">
          <span className="mono">0 мм</span>
          <span className="ribbon__bar">
            <span ref={bar} />
          </span>
          <span className="mono">{String(PROJECTS.length * 1000).replace(/\B(?=(\d{3})+$)/g, " ")} мм</span>
        </div>
      </div>
    </section>
  );
}
