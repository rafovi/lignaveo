"use client";

import Link from "next/link";
import { useId, useState } from "react";
import { BODIES, FACADES, HANDLES, TOPS, finishById, type Finish } from "@/data/finishes";
import { Drawing } from "@/components/config/Drawing";
import { useCount } from "@/components/ui/useCount";
import { formatUAH } from "@/data/catalog";
import { asset } from "@/lib/asset";
import { SecHead } from "./Sections";

/** Ряд зразків: кольорові/текстурні кружечки з підписом обраного. */
export function Swatches({ label, list, value, onChange, round }: { label: string; list: Finish[]; value: string; onChange: (id: string) => void; round?: boolean }) {
  const cur = finishById(list, value);
  return (
    <fieldset className="swatches">
      <legend className="swatches__legend">
        <span className="mono">{label}</span>
        <span className="swatches__cur">{cur.label}</span>
      </legend>
      <div className="swatches__row">
        {list.map((f) => (
          <button
            key={f.id}
            type="button"
            className={`swatch${round ? " swatch--round" : ""}`}
            aria-pressed={f.id === value}
            aria-label={f.label}
            title={f.label}
            onClick={() => onChange(f.id)}
            style={{ backgroundColor: f.color, backgroundImage: f.tex ? `url(${asset(`/img/${f.tex}-s.webp`)})` : undefined }}
          />
        ))}
      </div>
    </fieldset>
  );
}

const LEN = 3.6; // м.п. кухні на кресленні

export function FacadeLab() {
  const uid = useId().replace(/:/g, "");
  const [facade, setFacade] = useState("graphite");
  const [body, setBody] = useState("graphite");
  const [top, setTop] = useState("quartz-white");
  const [handle, setHandle] = useState("gola");
  const look = { facade: finishById(FACADES, facade), body: finishById(BODIES, body), top: finishById(TOPS, top), handle: finishById(HANDLES, handle) };
  // орієнтир: фасади + корпус + стільниця + ручки на 8 фасадів
  const price = Math.round((LEN * (9800 * look.facade.k + 6400 * look.body.k) + LEN * 2400 * look.top.k + 8 * look.handle.k) / 100) * 100;
  const shown = useCount(price);

  return (
    <section className="sec lab" aria-labelledby="lab-h">
      <div className="wrap">
        <SecHead
          n="04"
          label="Лабораторія фасаду"
          title="Зберіть кухню з матеріалів"
          lead="Змінюйте фасади, корпус, стільницю й ручки — креслення оновлюється одразу, а ціна-орієнтир перераховується."
        />
        <span id="lab-h" className="sr-only">Лабораторія фасаду</span>
        <div className="lab__grid">
          <div className="lab__sheet" data-reveal="fade">
            <div className="lab__sheet-top mono">
              <span>Кухня пряма · {LEN.toLocaleString("uk-UA")} м.п.</span>
              <span>М 1:30</span>
            </div>
            <Drawing kind="kitchen" look={look} size={{ w: LEN * 1000, h: 2600, d: 600 }} uid={`lab${uid}`} title="Кухня в лабораторії фасаду" />
          </div>
          <div className="lab__panel" data-reveal="up">
            <Swatches label="Фасади" list={FACADES} value={facade} onChange={setFacade} />
            <Swatches label="Корпус" list={BODIES} value={body} onChange={setBody} />
            <Swatches label="Стільниця" list={TOPS} value={top} onChange={setTop} />
            <Swatches label="Ручки" list={HANDLES} value={handle} onChange={setHandle} round />
            <div className="lab__price">
              <span className="mono">Орієнтир за {LEN.toLocaleString("uk-UA")} м.п.</span>
              <strong className="lab__sum" aria-hidden="true">
                {formatUAH(shown)}
              </strong>
              <span className="sr-only" aria-live="polite">
                {formatUAH(price)}
              </span>
              <span className="lab__note">Без техніки та мийки. Демо-розрахунок.</span>
            </div>
            <div className="lab__cta">
              <Link href="/calculator/" className="btn btn--dark">
                Точний розрахунок <span className="btn__arrow" aria-hidden="true" />
              </Link>
              <Link href="/materials/" className="link-line">
                Про матеріали
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
