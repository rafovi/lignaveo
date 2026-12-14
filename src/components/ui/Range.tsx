"use client";

import { useId } from "react";

/** Повзунок у стилі розмірної лінії: заповнення до значення, значення моноширинним шрифтом. */
export function Range({
  label, min, max, step, value, unit, onChange, dark,
}: {
  label: string; min: number; max: number; step: number; value: number; unit: string; onChange: (v: number) => void; dark?: boolean;
}) {
  const id = useId();
  const k = (value - min) / (max - min);
  const shown = Number.isInteger(step) ? value : value.toFixed(1);
  return (
    <div className={`range${dark ? " range--dark" : ""}`} style={{ "--k": k } as React.CSSProperties}>
      <label htmlFor={id} className="range__top">
        <span className="mono">{label}</span>
        <span className="range__val">
          {String(shown).replace(".", ",")} <small>{unit}</small>
        </span>
      </label>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-valuetext={`${String(shown).replace(".", ",")} ${unit}`}
      />
      <span className="range__scale mono" aria-hidden="true">
        <span>{String(min).replace(".", ",")}</span>
        <span>{String(max).replace(".", ",")}</span>
      </span>
    </div>
  );
}
