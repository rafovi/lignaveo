"use client";

import { useId, useState } from "react";

export type QA = { q: string; a: string };

/** Питання-відповіді: відкривається одне, висота анімується через grid-template-rows. */
export function Faq({ items }: { items: QA[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const id = useId();
  return (
    <ul className="faq" data-reveal="stagger">
      {items.map((it, i) => {
        const on = open === i;
        return (
          <li key={it.q} className={`faq__item${on ? " is-open" : ""}`}>
            <h3 className="faq__h">
              <button type="button" className="faq__q" aria-expanded={on} aria-controls={`${id}-${i}`} onClick={() => setOpen(on ? null : i)}>
                <span className="faq__n mono">{String(i + 1).padStart(2, "0")}</span>
                <span className="faq__text">{it.q}</span>
                <span className="faq__plus" aria-hidden="true" />
              </button>
            </h3>
            <div className="faq__a" id={`${id}-${i}`} role="region" aria-label={it.q}>
              <div>
                <p>{it.a}</p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
