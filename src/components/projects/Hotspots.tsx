"use client";

import { useState } from "react";
import type { Hotspot } from "@/data/projects";
import { photo } from "@/lib/asset";

/** Фото з точками-підказками: точка пульсує один раз при появі, по кліку/фокусу відкривається підпис. */
export function Hotspots({ name, alt, spots }: { name: string; alt: string; spots: Hotspot[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const p = photo(name);
  return (
    <figure className="hs" data-reveal="fade">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={p.s} srcSet={`${p.s} 720w, ${p.l} ${p.w}w`} sizes="(max-width: 899px) 100vw, 80vw" width={p.w} height={p.h} alt={alt} loading="lazy" />
      {spots.map((s, i) => (
        <div key={s.title} className={`hs__spot${open === i ? " is-open" : ""}${s.x > 60 ? " hs__spot--left" : ""}${s.y > 70 ? " hs__spot--up" : ""}`} style={{ left: `${s.x}%`, top: `${s.y}%`, "--i": i } as React.CSSProperties}>
          <button type="button" className="hs__dot" aria-expanded={open === i} aria-label={s.title} onClick={() => setOpen(open === i ? null : i)}>
            <span aria-hidden="true">{i + 1}</span>
          </button>
          <div className="hs__tip" role="note" hidden={open !== i}>
            <strong>{s.title}</strong>
            <span>{s.text}</span>
          </div>
        </div>
      ))}
      <figcaption className="mono hs__cap">Натисніть на точку, щоб побачити рішення</figcaption>
    </figure>
  );
}
