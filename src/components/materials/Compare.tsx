"use client";

import Link from "next/link";
import { useState } from "react";
import { MATERIALS } from "@/data/materials";

const PROPS = ["Міцність", "Вологостійкість", "Вибір декорів", "Ціна"];

/** Порівняння матеріалів: шкали 1–5, сортування за властивістю (смуги перебудовуються з анімацією). */
export function Compare() {
  const [by, setBy] = useState(0);
  const list = MATERIALS.filter((m) => !["furnitura", "ruchky", "mekhanizmy", "fasady"].includes(m.slug));
  const sorted = [...list].sort((a, b) => b.props[by][1] - a.props[by][1]);
  return (
    <div className="cmp">
      <div className="chips__row cmp__sort" role="group" aria-label="Сортувати за властивістю">
        {PROPS.map((p, i) => (
          <button key={p} type="button" className="chip" aria-pressed={by === i} onClick={() => setBy(i)}>
            {p}
          </button>
        ))}
      </div>
      <table className="cmp__table">
        <caption className="sr-only">Порівняння матеріалів за шкалою від 1 до 5</caption>
        <thead>
          <tr>
            <th scope="col" className="mono">Матеріал</th>
            {PROPS.map((p, i) => (
              <th scope="col" key={p} className={`mono${by === i ? " is-on" : ""}`}>
                {p}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sorted.map((m) => (
            <tr key={m.slug}>
              <th scope="row">
                <Link href={`/materials/${m.slug}/`} className="cmp__name">
                  {m.label}
                </Link>
              </th>
              {m.props.map(([k, v], i) => (
                <td key={k} className={by === i ? "is-on" : undefined}>
                  <span className="cmp__bar" aria-label={`${k}: ${v} з 5`} role="img">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <span key={n} className={n <= v ? "is-full" : undefined} />
                    ))}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="cmp__note muted">«Ціна» — відносна: 1 — найдоступніший, 5 — найдорожчий.</p>
    </div>
  );
}
