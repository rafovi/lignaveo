"use client";

import Link from "next/link";
import { useState } from "react";
import { CALC, calculate, defaultState, type CalcType } from "@/data/calc";
import { formatUAH } from "@/data/catalog";
import { useCount } from "@/components/ui/useCount";

/** Типовий розмір для перемикача «за метр / за типовий виріб». */
const TYPICAL: Record<CalcType["id"], { amount: number; label: string }> = {
  kitchen: { amount: 3.6, label: "кухня 3,6 м.п." },
  wardrobe: { amount: 2.4, label: "шафа 2,4 м" },
  walkin: { amount: 5, label: "гардеробна 5 м.п." },
  bath: { amount: 1.2, label: "тумба 1,2 м" },
  tv: { amount: 3, label: "ТВ-зона 3 м" },
};

function Price({ v }: { v: number }) {
  const n = useCount(v, 550);
  return <span className="ptab__v">{formatUAH(n)}</span>;
}

/** Ціни «від» з формули калькулятора: для кожного типу — за матеріалом фасадів. */
export function PriceTable() {
  const [mode, setMode] = useState<"unit" | "typical">("unit");
  return (
    <div className="ptab">
      <div className="ptab__mode" role="group" aria-label="Як показувати ціни">
        <button type="button" className="chip" aria-pressed={mode === "unit"} onClick={() => setMode("unit")}>
          За метр
        </button>
        <button type="button" className="chip" aria-pressed={mode === "typical"} onClick={() => setMode("typical")}>
          За типовий виріб
        </button>
      </div>
      <div className="ptab__grid">
        {CALC.map((t) => {
          const amount = mode === "unit" ? 1 : TYPICAL[t.id].amount;
          return (
            <section key={t.id} className="ptab__card" aria-labelledby={`pt-${t.id}`}>
              <header className="ptab__head">
                <h3 className="t-3" id={`pt-${t.id}`}>
                  {t.label}
                </h3>
                <span className="mono">{mode === "unit" ? `за 1 ${t.amount.unit}` : TYPICAL[t.id].label}</span>
              </header>
              <ul>
                {t.facade.options.map((f) => {
                  const r = calculate({ ...defaultState(t.id), amount, facade: f.id, install: false });
                  return (
                    <li key={f.id}>
                      <span>{f.label}</span>
                      <span className="ptab__dots" aria-hidden="true" />
                      <span>
                        <span className="mono ptab__from">від</span> <Price v={r.total} />
                      </span>
                    </li>
                  );
                })}
              </ul>
              <Link href="/calculator/" className="link-line ptab__link">
                Розрахувати точніше
              </Link>
            </section>
          );
        })}
      </div>
    </div>
  );
}
