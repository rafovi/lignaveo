"use client";

import Link from "next/link";
import { useState } from "react";
import { calcType, calculate, defaultState, type CalcState } from "@/data/calc";
import { formatUAH } from "@/data/catalog";
import { useCount } from "@/components/ui/useCount";
import { Range } from "@/components/ui/Range";
import { SecHead } from "./Sections";

export const DRAFT_KEY = "lignaveo:calc-draft";

/** Міні-калькулятор кухні: 4 параметри, сума перераховується одразу; чернетка передається в повний калькулятор. */
export function MiniCalc() {
  const t = calcType("kitchen");
  const [s, setS] = useState<CalcState>(() => defaultState("kitchen"));
  const r = calculate(s);
  const min = useCount(r.min);
  const max = useCount(r.max);
  const set = (p: Partial<CalcState>) => setS((o) => ({ ...o, ...p }));

  const save = () => {
    try {
      localStorage.setItem(DRAFT_KEY, JSON.stringify(s));
    } catch {
      /* приватний режим */
    }
  };

  return (
    <section className="sec mini" aria-labelledby="mini-h">
      <div className="wrap">
        <div className="mini__box">
          <div className="mini__intro">
            <SecHead n="06" label="Калькулятор" title="Скільки коштуватиме кухня" dark />
            <span id="mini-h" className="sr-only">Міні-калькулятор кухні</span>
            <p className="mini__lead">Попередній діапазон за хвилину. Точну ціну фіксуємо після заміру і 3D-проєкту.</p>
          </div>
          <div className="mini__form">
            <Range
              label={t.amount.label}
              min={t.amount.min}
              max={t.amount.max}
              step={t.amount.step}
              value={s.amount}
              unit={t.amount.unit}
              onChange={(amount) => set({ amount })}
              dark
            />
            <ChipGroup label="Планування" options={t.layout!.options} value={s.layout} onChange={(layout) => set({ layout })} />
            <ChipGroup label="Фасади" options={t.facade.options} value={s.facade} onChange={(facade) => set({ facade })} />
            <ChipGroup label="Стільниця" options={t.top!.options} value={s.top} onChange={(top) => set({ top })} />
          </div>
          <div className="mini__result">
            <span className="mono">Попередньо</span>
            <strong className="mini__sum" aria-hidden="true">
              <span>{formatUAH(min)}</span> — <span>{formatUAH(max)}</span>
            </strong>
            <span className="sr-only" aria-live="polite">
              Від {formatUAH(r.min)} до {formatUAH(r.max)}
            </span>
            <span className="mini__term mono">
              Термін: {r.weeks[0]}–{r.weeks[1]} тижнів · замір і 3D-проєкт — 0 ₴
            </span>
            <Link href="/calculator/" className="btn btn--lime" onClick={save}>
              Детальний розрахунок <span className="btn__arrow" aria-hidden="true" />
            </Link>
            <span className="mini__demo">Демо-розрахунок: ставки умовні, для портфоліо.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ChipGroup({ label, options, value, onChange }: { label: string; options: { id: string; label: string }[]; value: string; onChange: (id: string) => void }) {
  return (
    <fieldset className="chips">
      <legend className="mono">{label}</legend>
      <div className="chips__row">
        {options.map((o) => (
          <button key={o.id} type="button" className="chip" aria-pressed={o.id === value} onClick={() => onChange(o.id)}>
            {o.label}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
