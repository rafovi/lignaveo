"use client";

import { useEffect, useRef, useState } from "react";
import { photo } from "@/lib/asset";

/** Олівцевий ескіз із фото: контури (оператор Собеля) темними штрихами на прозорому тлі. Рахується один раз. */
function drawSketch(img: HTMLImageElement, cv: HTMLCanvasElement) {
  const W = 960;
  const H = Math.round((W * img.naturalHeight) / img.naturalWidth);
  cv.width = W;
  cv.height = H;
  const ctx = cv.getContext("2d", { willReadFrequently: true });
  if (!ctx) return;
  ctx.drawImage(img, 0, 0, W, H);
  const src = ctx.getImageData(0, 0, W, H).data;
  const g = new Float32Array(W * H);
  for (let i = 0; i < W * H; i++) g[i] = src[i * 4] * 0.3 + src[i * 4 + 1] * 0.59 + src[i * 4 + 2] * 0.11;
  const out = ctx.createImageData(W, H);
  const d = out.data;
  for (let y = 1; y < H - 1; y++) {
    for (let x = 1; x < W - 1; x++) {
      const i = y * W + x;
      const gx = g[i - W + 1] + 2 * g[i + 1] + g[i + W + 1] - g[i - W - 1] - 2 * g[i - 1] - g[i + W - 1];
      const gy = g[i + W - 1] + 2 * g[i + W] + g[i + W + 1] - g[i - W - 1] - 2 * g[i - W] - g[i - W + 1];
      const m = Math.min(255, Math.hypot(gx, gy) * 0.9);
      const a = m < 28 ? 0 : Math.min(235, (m - 28) * 1.6);
      d[i * 4] = 38;
      d[i * 4 + 1] = 40;
      d[i * 4 + 2] = 36;
      d[i * 4 + 3] = a;
    }
  }
  ctx.putImageData(out, 0, 0);
}

/**
 * «Ескіз / результат»: та сама сцена як олівцевий ескіз на міліметрівці і як готовий інтер'єр.
 * Межу рухає звичайний повзунок (клавіатура, мишка, палець). Шар ескізу зсувається translate, без clip-path.
 */
export function SketchSlider({ name, alt }: { name: string; alt: string }) {
  const [v, setV] = useState(50);
  const [ready, setReady] = useState(false);
  const cv = useRef<HTMLCanvasElement>(null);
  const p = photo(name);

  useEffect(() => {
    const img = new Image();
    img.decoding = "async";
    img.src = p.s;
    let dead = false;
    img
      .decode()
      .then(() => {
        if (dead || !cv.current) return;
        drawSketch(img, cv.current);
        setReady(true);
      })
      .catch(() => {});
    return () => {
      dead = true;
    };
  }, [p.s]);

  return (
    <figure className={`sk${ready ? " is-ready" : ""}`} style={{ "--v": `${v}%` } as React.CSSProperties}>
      <div className="sk__stage">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="sk__real" src={p.s} srcSet={`${p.s} 720w, ${p.l} ${p.w}w`} sizes="(max-width: 899px) 100vw, 80vw" width={p.w} height={p.h} alt={alt} loading="lazy" />
        <div className="sk__mask" aria-hidden="true">
          <div className="sk__sketch">
            <canvas ref={cv} className="sk__canvas" />
          </div>
        </div>
        <span className="sk__line" aria-hidden="true">
          <span className="sk__knob">
            <span className="btn__arrow" />
            <span className="btn__arrow" />
          </span>
        </span>
        <span className="sk__tag sk__tag--l mono" aria-hidden="true">Ескіз</span>
        <span className="sk__tag sk__tag--r mono" aria-hidden="true">Результат</span>
        <input
          type="range"
          min={0}
          max={100}
          value={v}
          onChange={(e) => setV(Number(e.target.value))}
          className="sk__input"
          aria-label="Межа між ескізом і результатом"
          aria-valuetext={`Ескіз ${v}%`}
        />
      </div>
      <figcaption className="mono">Потягніть лінію: ескіз на етапі проєкту → готовий інтер&apos;єр</figcaption>
    </figure>
  );
}
