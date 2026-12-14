"use client";

import { useEffect, useRef, useState } from "react";
import { SecHead } from "./Sections";

export const STAGES = [
  { t: "Заявка і консультація", d: "Розповідаєте про задачу, ми уточнюємо побажання, бюджет і терміни. Телефоном, у месенджері або в шоурумі.", time: "1 день" },
  { t: "Замір", d: "Інженер приїжджає з лазерним далекоміром і фіксує стіни, ніші, розетки, труби й вентиляцію.", time: "1–3 дні", note: "Безкоштовно при укладанні договору" },
  { t: "Проєкт і кошторис", d: "3D-візуалізація, робочі креслення і точний кошторис. Після погодження ціна фіксується в договорі.", time: "3–5 днів" },
  { t: "Виготовлення", d: "Розкрій, крайкування, фарбування фасадів і контрольне збирання в нашому цеху.", time: "3–6 тижнів" },
  { t: "Доставка й монтаж", d: "Збираємо, вирівнюємо фасади, підключаємо вбудовану техніку і прибираємо за собою.", time: "1–3 дні" },
];

/** Етапи: ліва колонка «липне», праворуч кроки; розмірна лінія росте з прокруткою, активний крок підсвічується. */
export function Stages({ n = "05" }: { n?: string }) {
  const list = useRef<HTMLOListElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ol = list.current;
    if (!ol) return;
    const items = Array.from(ol.children) as HTMLElement[];
    let raf = 0;
    const upd = () => {
      raf = 0;
      const mid = window.innerHeight * 0.55;
      const r = ol.getBoundingClientRect();
      const k = Math.min(1, Math.max(0, (mid - r.top) / r.height));
      if (line.current) line.current.style.transform = `scaleY(${k})`;
      let a = 0;
      items.forEach((el, i) => {
        if (el.getBoundingClientRect().top < mid) a = i;
      });
      setActive(a);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(upd);
    };
    upd();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section className="sec stages" aria-labelledby="stages-h">
      <div className="wrap stages__grid">
        <div className="stages__aside">
          <SecHead n={n} label="Етапи" title="Від дзвінка до монтажу" lead="П'ять кроків, у кожного — свій відповідальний і зрозумілий термін." />
          <span id="stages-h" className="sr-only">Етапи роботи</span>
          <div className="stages__big" aria-hidden="true">
            <span className="stages__big-n" key={active}>
              0{active + 1}
            </span>
            <span className="mono">/ 05</span>
          </div>
        </div>
        <div className="stages__body">
          <span className="stages__line" aria-hidden="true">
            <span ref={line} />
          </span>
          <ol ref={list} className="stages__list">
            {STAGES.map((s, i) => (
              <li key={s.t} className={`stages__item${i <= active ? " is-on" : ""}`}>
                <span className="stages__dot" aria-hidden="true" />
                <span className="stages__n mono">Крок {i + 1}</span>
                <h3 className="t-3">{s.t}</h3>
                <p className="muted">{s.d}</p>
                <span className="stages__time mono">
                  {s.time}
                  {s.note && <em> · {s.note}</em>}
                </span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
