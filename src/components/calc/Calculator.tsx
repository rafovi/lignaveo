"use client";

import { useEffect, useRef, useState } from "react";
import { CALC, calcType, calculate, defaultState, type CalcState } from "@/data/calc";
import { formatUAH } from "@/data/catalog";
import { ChipGroup, DRAFT_KEY } from "@/components/home/MiniCalc";
import { Range } from "@/components/ui/Range";
import { useCount } from "@/components/ui/useCount";
import { ScrollRow } from "@/components/ui/ScrollRow";
import { LeadForm } from "@/components/forms/LeadForm";

const SAVED_KEY = "lignaveo:calc-saved";
const INTEREST: Record<string, string> = { kitchen: "kitchen", wardrobe: "wardrobe", walkin: "wardrobe", bath: "rooms", tv: "rooms" };

/** Рядок розбивки: сума лічильником + смуга частки від загальної суми. */
function Line({ label, value, total }: { label: string; value: number; total: number }) {
  const v = useCount(value, 500);
  return (
    <li className="calc__line">
      <span className="calc__line-top">
        <span>{label}</span>
        <span className="calc__line-v">{value ? formatUAH(v) : "безкоштовно"}</span>
      </span>
      <span className="calc__line-bar" aria-hidden="true">
        <span style={{ transform: `scaleX(${total ? value / total : 0})` }} />
      </span>
    </li>
  );
}

/**
 * Калькулятор вартості (демо): 5 типів меблів, параметри під тип, сума перераховується одразу,
 * діапазон, розбивка, термін. Розрахунок можна зберегти (localStorage) і надіслати в заявці.
 */
export function Calculator() {
  const [s, setS] = useState<CalcState>(() => defaultState("kitchen"));
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState(false);
  const t = calcType(s.type);
  const r = calculate(s);
  const resRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [bar, setBar] = useState(false);
  const min = useCount(r.min);
  const max = useCount(r.max);

  // нижня панель з ціною на телефоні: видна, поки параметри на екрані, а блок результату — ні
  useEffect(() => {
    const res = resRef.current;
    const grid = gridRef.current;
    if (!res || !grid) return;
    let resIn = false;
    let gridIn = false;
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (e.target === res) resIn = e.isIntersecting;
        else gridIn = e.isIntersecting;
      }
      setBar(gridIn && !resIn);
    });
    io.observe(res);
    io.observe(grid);
    return () => io.disconnect();
  }, []);

  // чернетка з міні-калькулятора або сторінки виробу
  useEffect(() => {
    let raw: string | null = null;
    try {
      raw = localStorage.getItem(DRAFT_KEY);
    } catch {
      /* приватний режим */
    }
    if (!raw) return;
    try {
      const d = JSON.parse(raw) as CalcState;
      if (CALC.some((c) => c.id === d.type)) {
        // чернетку видаляємо лише після застосування (у dev React запускає ефект двічі)
        const id = requestAnimationFrame(() => {
          setS({ ...defaultState(d.type), ...d });
          try {
            localStorage.removeItem(DRAFT_KEY);
          } catch {
            /* приватний режим */
          }
        });
        return () => cancelAnimationFrame(id);
      }
    } catch {
      /* пошкоджена чернетка */
    }
  }, []);

  const set = (p: Partial<CalcState>) => {
    setS((o) => ({ ...o, ...p }));
    setSaved(false);
  };
  const switchType = (id: CalcState["type"]) => {
    setS(defaultState(id));
    setSaved(false);
  };
  const amountStr = `${String(s.amount.toFixed(1)).replace(".", ",")} ${t.amount.unit}`;
  const summary = [
    `${t.label}, ${amountStr}`,
    t.layout && t.layout.options.find((o) => o.id === s.layout)?.label,
    `${t.facade.label}: ${t.facade.options.find((o) => o.id === s.facade)?.label}`,
    t.top && `${t.top.label}: ${t.top.options.find((o) => o.id === s.top)?.label}`,
    `${t.hardware.label}: ${t.hardware.options.find((o) => o.id === s.hardware)?.label}`,
    ...s.extras.map((id) => t.extras.find((e) => e.id === id)?.label),
    `Орієнтир: ${formatUAH(r.min)} — ${formatUAH(r.max)}`,
  ]
    .filter(Boolean)
    .join("; ");

  const save = (e: React.MouseEvent) => {
    try {
      const list = JSON.parse(localStorage.getItem(SAVED_KEY) || "[]");
      localStorage.setItem(SAVED_KEY, JSON.stringify([{ at: Math.round(performance.timeOrigin + e.timeStamp), state: s, total: r.total, summary }, ...list].slice(0, 10)));
    } catch {
      /* приватний режим */
    }
    setSaved(true);
  };

  return (
    <div className="calc">
      <ScrollRow label="Тип меблів" className="calc__types">
        {CALC.map((c) => (
          <button key={c.id} type="button" className="tab" aria-pressed={s.type === c.id} onClick={() => switchType(c.id)}>
            {c.label}
          </button>
        ))}
      </ScrollRow>

      <div className="calc__grid" ref={gridRef}>
        <div className="calc__params" key={s.type}>
          <section className="calc__block">
            <p className="calc__n mono">01 · Розмір</p>
            <Range label={t.amount.label} min={t.amount.min} max={t.amount.max} step={t.amount.step} value={s.amount} unit={t.amount.unit} onChange={(amount) => set({ amount })} />
          </section>
          <section className="calc__block">
            <p className="calc__n mono">02 · Конструкція і матеріали</p>
            {t.layout && <ChipGroup label={t.layout.label} options={t.layout.options} value={s.layout} onChange={(layout) => set({ layout })} />}
            <ChipGroup label={t.facade.label} options={t.facade.options} value={s.facade} onChange={(facade) => set({ facade })} />
            {t.top && <ChipGroup label={t.top.label} options={t.top.options} value={s.top} onChange={(top) => set({ top })} />}
            <ChipGroup label={t.hardware.label} options={t.hardware.options} value={s.hardware} onChange={(hardware) => set({ hardware })} />
          </section>
          <fieldset className="calc__block cfg__opts">
            <legend className="calc__n mono">03 · Додатково</legend>
            {t.extras.map((x) => {
              const on = s.extras.includes(x.id);
              return (
                <label key={x.id} className={`check${on ? " is-on" : ""}`}>
                  <input type="checkbox" checked={on} onChange={() => set({ extras: on ? s.extras.filter((e) => e !== x.id) : [...s.extras, x.id] })} />
                  <span className="check__box" aria-hidden="true" />
                  <span className="check__text">{x.label}</span>
                  <span className="check__price mono">
                    +{formatUAH(x.price)}
                    {x.per ? `/${t.amount.unit}` : ""}
                  </span>
                </label>
              );
            })}
            <label className={`check${s.install ? " is-on" : ""}`}>
              <input type="checkbox" checked={s.install} onChange={() => set({ install: !s.install })} />
              <span className="check__box" aria-hidden="true" />
              <span className="check__text">Доставка й монтаж по Києву</span>
              <span className="check__price mono">+8%</span>
            </label>
          </fieldset>
        </div>

        <aside className="calc__result" id="calc-result" ref={resRef} aria-label="Результат розрахунку">
          <div className="calc__res-in">
            <span className="mono calc__res-label">Попередня вартість · {t.label.toLowerCase()}</span>
            <strong className="calc__range" aria-hidden="true">
              <span>{formatUAH(min)}</span> <span className="calc__dash">—</span> <span>{formatUAH(max)}</span>
            </strong>
            <span className="sr-only" aria-live="polite">
              Від {formatUAH(r.min)} до {formatUAH(r.max)}
            </span>
            <span className="calc__term mono">
              Виготовлення: {r.weeks[0]}–{r.weeks[1]} тижнів
            </span>
            <ul className="calc__lines">
              {r.lines.map((l) => (
                <Line key={l.label} label={l.label} value={l.value} total={r.total} />
              ))}
            </ul>
            <div className="calc__total">
              <span>Разом за розрахунком</span>
              <strong>{formatUAH(r.total)}</strong>
            </div>
            <div className="calc__btns">
              <button type="button" className="btn btn--lime" onClick={() => setForm(true)}>
                Надіслати менеджеру <span className="btn__arrow" aria-hidden="true" />
              </button>
              <button type="button" className="btn btn--line-light btn--sm" onClick={save}>
                {saved ? "Збережено" : "Зберегти розрахунок"}
              </button>
            </div>
            <p className="calc__demo">
              Демо-калькулятор для портфоліо: ставки умовні. Точна ціна фіксується в договорі після заміру і 3D-проєкту; діапазон −10% / +12%
              враховує особливості приміщення.
            </p>
          </div>
        </aside>
      </div>

      <a href="#calc-result" className={`calc__mbar${bar ? " is-on" : ""}`} aria-hidden={!bar} tabIndex={bar ? 0 : -1}>
        <span className="mono">Орієнтир</span>
        <strong>
          {formatUAH(min)} — {formatUAH(max)}
        </strong>
        <span className="btn__arrow" aria-hidden="true" style={{ transform: "rotate(90deg)" }} />
      </a>

      {form && (
        <section className="calc__form" aria-labelledby="calc-form-h">
          <div className="calc__form-head">
            <h2 className="t-3" id="calc-form-h">
              Розрахунок для менеджера
            </h2>
            <button type="button" className="link-line" onClick={() => setForm(false)}>
              Згорнути
            </button>
          </div>
          <LeadForm interest={INTEREST[s.type]} note={summary} compact />
        </section>
      )}
    </div>
  );
}
