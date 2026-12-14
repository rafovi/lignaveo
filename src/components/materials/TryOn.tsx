"use client";

import { useId, useState } from "react";
import type { Material } from "@/data/materials";
import { BODIES, FACADES, HANDLES, TOPS, finishById, type Finish } from "@/data/finishes";
import { Drawing } from "@/components/config/Drawing";
import { asset } from "@/lib/asset";

/** Куди «приміряти» декор матеріалу на кресленні. */
const TARGET: Record<string, "facade" | "top" | "handle"> = { hpl: "top", "akryl-kamin": "top", kvarts: "top", ruchky: "handle" };

const isDark = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return ((n >> 16) & 255) * 0.3 + ((n >> 8) & 255) * 0.59 + (n & 255) * 0.11 < 110;
};

/** Примірка: декори матеріалу на кресленні кухні або шафи + велике фото текстури. */
export function TryOn({ m }: { m: Material }) {
  const uid = useId().replace(/:/g, "");
  const [i, setI] = useState(0);
  const d = m.decors[i];
  const target = TARGET[m.slug] ?? "facade";
  const fin: Finish = { id: `${m.slug}-${i}`, label: d.label, color: d.color, tex: d.tex, dark: isDark(d.color), k: 1 };
  const kitchen = target === "top";
  const look = {
    facade: target === "facade" ? fin : finishById(FACADES, kitchen ? "milk" : "graphite"),
    body: finishById(BODIES, "white"),
    top: kitchen ? fin : finishById(TOPS, "quartz-white"),
    handle: target === "handle" ? { ...finishById(HANDLES, "black"), id: d.label === "Без ручок" ? "gola" : "bar", color: d.color } : finishById(HANDLES, "black"),
  };

  return (
    <div className="tryon">
      <div className="tryon__stage">
        <div className="tryon__sheet">
          <Drawing kind={kitchen ? "kitchen" : "wardrobe"} look={look} size={kitchen ? { w: 3600, h: 2400, d: 600 } : { w: 2400, h: 2600, d: 600 }} uid={`t${uid}`} title={`${m.label}: ${d.label}`} />
        </div>
        <div className="tryon__sample" key={i} aria-hidden="true" style={{ backgroundColor: d.color, backgroundImage: d.tex ? `url(${asset(`/img/${d.tex}-l.webp`)})` : undefined }}>
          <span className="mono">{d.label}</span>
        </div>
      </div>
      <fieldset className="swatches tryon__swatches">
        <legend className="swatches__legend">
          <span className="mono">Декор · {i + 1} / {m.decors.length}</span>
          <span className="swatches__cur">{d.label}</span>
        </legend>
        <div className="swatches__row">
          {m.decors.map((x, j) => (
            <button
              key={x.label}
              type="button"
              className={`swatch swatch--lg${target === "handle" ? " swatch--round" : ""}`}
              aria-pressed={i === j}
              aria-label={x.label}
              title={x.label}
              onClick={() => setI(j)}
              style={{ backgroundColor: x.color, backgroundImage: x.tex ? `url(${asset(`/img/${x.tex}-s.webp`)})` : undefined }}
            />
          ))}
        </div>
      </fieldset>
    </div>
  );
}
