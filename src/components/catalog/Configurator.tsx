"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { configPrice, defaultConfig, formatUAH, SIZE_LIMITS, type Config, type Product } from "@/data/catalog";
import { BODIES, FACADES, HANDLES, TOPS, finishById } from "@/data/finishes";
import { calcType, defaultState, type CalcState } from "@/data/calc";
import { Drawing } from "@/components/config/Drawing";
import { Swatches } from "@/components/home/FacadeLab";
import { DRAFT_KEY } from "@/components/home/MiniCalc";
import { Range } from "@/components/ui/Range";
import { useCount } from "@/components/ui/useCount";
import { saveConfig } from "@/lib/configs";

/** Який тип повного калькулятора відповідає виробу. */
function calcFor(p: Product): CalcState["type"] | null {
  if (p.group === "kukhni") return "kitchen";
  if (p.sub === "harderobni") return "walkin";
  if (p.group === "shafy" || p.sub === "peredpokii") return "wardrobe";
  if (p.sub === "vanna") return "bath";
  if (p.sub === "tv-zony" || p.sub === "vitalnia") return "tv";
  return null;
}

const DIM_LABEL: Record<string, [string, string, string]> = {
  table: ["Довжина", "Висота", "Ширина"],
  bed: ["Ширина", "Висота узголів'я", "Довжина"],
};

/** Конструктор виробу: креслення оновлюється від розмірів і оздоблення, ціна перераховується, конфігурацію можна зберегти. */
export function Configurator({ p }: { p: Product }) {
  const uid = useId().replace(/:/g, "");
  const [c, setC] = useState<Config>(() => defaultConfig(p));
  const [saved, setSaved] = useState(false);
  const lim = SIZE_LIMITS[p.kind];
  const price = configPrice(p, c);
  const shown = useCount(price);
  const set = (patch: Partial<Config>) => {
    setC((o) => ({ ...o, ...patch }));
    setSaved(false);
  };
  const look = {
    facade: finishById(FACADES, c.facade),
    body: finishById(BODIES, c.body),
    top: c.top ? finishById(TOPS, c.top) : undefined,
    handle: finishById(HANDLES, c.handle),
  };
  const labels = DIM_LABEL[p.kind] ?? ["Ширина", "Висота", "Глибина"];
  const calc = calcFor(p);
  const changed = JSON.stringify(c) !== JSON.stringify(defaultConfig(p));

  const toCalc = () => {
    if (!calc) return;
    const t = calcType(calc);
    const amount = Math.min(t.amount.max, Math.max(t.amount.min, Math.round((c.w / 1000) * 10) / 10));
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify({ ...defaultState(calc), amount }));
    } catch {
      /* приватний режим */
    }
  };

  return (
    <div className="cfg">
      <div className="cfg__sheet">
        <div className="lab__sheet-top mono">
          <span>{p.title}</span>
          <span>
            {c.w} × {c.h} × {c.d} мм
          </span>
        </div>
        <Drawing kind={p.kind} look={look} size={c} uid={`c${uid}`} title={p.title} />
      </div>
      <div className="cfg__panel">
        <div className="cfg__group">
          <p className="cfg__h mono">01 · Розміри, мм</p>
          <Range label={labels[0]} min={lim.w[0]} max={lim.w[1]} step={10} value={c.w} unit="мм" onChange={(w) => set({ w })} />
          <Range label={labels[1]} min={lim.h[0]} max={lim.h[1]} step={10} value={c.h} unit="мм" onChange={(h) => set({ h })} />
          <Range label={labels[2]} min={lim.d[0]} max={lim.d[1]} step={10} value={c.d} unit="мм" onChange={(d) => set({ d })} />
        </div>
        <div className="cfg__group">
          <p className="cfg__h mono">02 · Оздоблення</p>
          <Swatches label="Фасади" list={FACADES} value={c.facade} onChange={(facade) => set({ facade })} />
          <Swatches label="Корпус" list={BODIES} value={c.body} onChange={(body) => set({ body })} />
          {p.finish.top && <Swatches label="Стільниця" list={TOPS} value={c.top} onChange={(top) => set({ top })} />}
          <Swatches label="Ручки" list={HANDLES} value={c.handle} onChange={(handle) => set({ handle })} round />
        </div>
        <fieldset className="cfg__group cfg__opts">
          <legend className="cfg__h mono">03 · Опції</legend>
          {p.options.map((o) => {
            const on = c.options.includes(o);
            return (
              <label key={o} className={`check${on ? " is-on" : ""}`}>
                <input type="checkbox" checked={on} onChange={() => set({ options: on ? c.options.filter((x) => x !== o) : [...c.options, o] })} />
                <span className="check__box" aria-hidden="true" />
                <span>{o}</span>
              </label>
            );
          })}
        </fieldset>
        <div className="cfg__sum">
          <span className="mono">Орієнтовна вартість конфігурації</span>
          <strong className="lab__sum" aria-hidden="true">
            {formatUAH(shown)}
          </strong>
          <span className="sr-only" aria-live="polite">
            {formatUAH(price)}
          </span>
          <span className="lab__note">Без доставки й монтажу (+8%). Точна ціна — після заміру. Демо-розрахунок.</span>
          <div className="cfg__btns">
            <button
              type="button"
              className="btn btn--lime"
              onClick={() => {
                saveConfig({ slug: p.slug, title: p.title, price, config: c });
                setSaved(true);
              }}
            >
              {saved ? "Збережено в обраному" : "Зберегти конфігурацію"}
            </button>
            {changed && (
              <button type="button" className="btn btn--line-light btn--sm" onClick={() => { setC(defaultConfig(p)); setSaved(false); }}>
                Скинути
              </button>
            )}
          </div>
          {saved && (
            <Link href="/favorites/" className="cfg__saved link-line" role="status">
              Відкрити збережені конфігурації
            </Link>
          )}
          {calc && (
            <Link href="/calculator/" className="cfg__calc link-line" onClick={toCalc}>
              Детальний розрахунок у калькуляторі
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
