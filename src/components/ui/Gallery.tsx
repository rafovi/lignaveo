"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { photo } from "@/lib/asset";
import { lockScroll } from "@/lib/scroll";

/** Галерея: велике фото + мініатюри; клік по фото — повноекранний перегляд (стрілки, Esc, свайп). */
export function Gallery({ names, alt, priority }: { names: string[]; alt: string; priority?: boolean }) {
  const [cur, setCur] = useState(0);
  const [full, setFull] = useState(false);
  const back = useRef<HTMLElement | null>(null);
  const touch = useRef<number | null>(null);
  const n = names.length;
  const go = useCallback((d: number) => setCur((c) => (c + d + n) % n), [n]);

  useEffect(() => {
    if (!full) return;
    lockScroll(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFull(false);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      document.removeEventListener("keydown", onKey);
      back.current?.focus?.({ preventScroll: true });
    };
  }, [full, go]);

  const p = photo(names[cur]);
  return (
    <div className="gal">
      <button
        type="button"
        className="gal__main"
        onClick={(e) => {
          back.current = e.currentTarget;
          setFull(true);
        }}
        aria-label={`Відкрити фото на весь екран: ${alt}`}
      >
        {names.map((nm, i) => {
          const q = photo(nm);
          return (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={nm}
              src={q.s}
              srcSet={`${q.s} 720w, ${q.l} ${q.w}w`}
              sizes="(max-width: 899px) 100vw, 58vw"
              width={q.w}
              height={q.h}
              alt={i === cur ? alt : ""}
              aria-hidden={i !== cur}
              className={i === cur ? "is-on" : undefined}
              loading={i === 0 && priority ? "eager" : "lazy"}
              fetchPriority={i === 0 && priority ? "high" : undefined}
            />
          );
        })}
        <span className="gal__zoom mono" aria-hidden="true">
          {String(cur + 1).padStart(2, "0")} / {String(n).padStart(2, "0")} · на весь екран
        </span>
      </button>
      {n > 1 && (
        <ul className="gal__thumbs">
          {names.map((nm, i) => (
            <li key={nm}>
              <button type="button" className="gal__thumb" aria-pressed={i === cur} aria-label={`Фото ${i + 1}`} onClick={() => setCur(i)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={photo(nm).s} alt="" width={120} height={90} loading="lazy" />
              </button>
            </li>
          ))}
        </ul>
      )}
      {full && (
        <div
          className="lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touch.current === null) return;
            const dx = e.changedTouches[0].clientX - touch.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touch.current = null;
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={p.l} src={p.l} alt={alt} className="lightbox__img" width={p.w} height={p.h} />
          <span className="lightbox__count mono">
            {cur + 1} / {n}
          </span>
          <button type="button" className="lightbox__close" onClick={() => setFull(false)} aria-label="Закрити" autoFocus>
            <span aria-hidden="true" />
          </button>
          {n > 1 && (
            <>
              <button type="button" className="lightbox__nav lightbox__nav--prev" onClick={() => go(-1)} aria-label="Попереднє фото">
                <span className="btn__arrow" aria-hidden="true" />
              </button>
              <button type="button" className="lightbox__nav lightbox__nav--next" onClick={() => go(1)} aria-label="Наступне фото">
                <span className="btn__arrow" aria-hidden="true" />
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
}
