"use client";

import { useMemo, useState } from "react";
import { Select } from "@/components/ui/Select";
import { useMounted } from "@/components/ui/useMounted";

const INTERESTS = [
  { value: "kitchen", label: "Кухня" },
  { value: "wardrobe", label: "Шафа або гардеробна" },
  { value: "rooms", label: "Меблі для кімнати" },
  { value: "item", label: "Окремий виріб" },
  { value: "office", label: "Офіс або комерційне приміщення" },
  { value: "other", label: "Ще не вирішили" },
];

export const DISTRICTS = [
  "Голосіївський", "Дарницький", "Деснянський", "Дніпровський", "Оболонський",
  "Печерський", "Подільський", "Святошинський", "Солом'янський", "Шевченківський", "Київська область (до 30 км)",
].map((d) => ({ value: d, label: d }));

const CHANNELS = ["Дзвінок", "Telegram", "Viber"];
const SLOTS = ["09:00–11:00", "11:00–13:00", "14:00–16:00", "16:00–18:00"];
const DAY = ["нд", "пн", "вт", "ср", "чт", "пт", "сб"];
const MON = ["січ", "лют", "бер", "квіт", "трав", "черв", "лип", "серп", "вер", "жовт", "лист", "груд"];

/** Маска телефону +380 XX XXX XX XX */
function maskPhone(v: string) {
  let d = v.replace(/\D/g, "");
  if (d.startsWith("380")) d = d.slice(3);
  else if (d.startsWith("0")) d = d.slice(1);
  d = d.slice(0, 9);
  const p = [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean);
  return d.length ? `+380 ${p.join(" ")}` : "";
}

/** Найближчі 8 робочих днів (без неділі), починаючи з завтра. */
function nextDays() {
  const out: { value: string; day: string; date: string }[] = [];
  const d = new Date();
  while (out.length < 8) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) continue;
    out.push({ value: d.toISOString().slice(0, 10), day: DAY[d.getDay()], date: `${d.getDate()} ${MON[d.getMonth()]}` });
  }
  return out;
}

type Errors = Partial<Record<"name" | "phone" | "interest" | "district" | "date" | "slot", string>>;

/**
 * Форма заявки (демо): перевіряє поля і показує результат, але нікуди не надсилає дані.
 * variant="measure" — запис на замір: район, дата й час.
 */
export function LeadForm({ variant = "consult", interest: initInterest = "", note, compact }: { variant?: "consult" | "measure"; interest?: string; note?: string; compact?: boolean }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [interest, setInterest] = useState(initInterest);
  const [district, setDistrict] = useState("");
  const [date, setDate] = useState("");
  const [slot, setSlot] = useState("");
  const [channel, setChannel] = useState(CHANNELS[0]);
  const [msg, setMsg] = useState(note ?? "");
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const mounted = useMounted();
  // дати рахуємо лише в браузері: у статичному HTML — дата збірки
  const days = useMemo(() => (variant === "measure" && mounted ? nextDays() : []), [variant, mounted]);

  const validate = () => {
    const e: Errors = {};
    if (name.trim().length < 2) e.name = "Вкажіть ім'я";
    if (phone.replace(/\D/g, "").length !== 12) e.phone = "Номер у форматі +380 XX XXX XX XX";
    if (!interest) e.interest = "Оберіть, що плануєте";
    if (variant === "measure") {
      if (!district) e.district = "Оберіть район";
      if (!date) e.date = "Оберіть дату";
      if (!slot) e.slot = "Оберіть час";
    }
    return e;
  };

  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) {
      const first = Object.keys(e)[0];
      document.querySelector<HTMLElement>(`[data-field="${first}"] input, [data-field="${first}"] button`)?.focus();
      return;
    }
    setSent(true);
  };

  if (sent) {
    const day = days.find((d) => d.value === date);
    return (
      <div className="lead-form lead-form--done" role="status">
        <span className="lead-form__check" aria-hidden="true" />
        <h3 className="t-3">{variant === "measure" ? "Замір заплановано" : "Заявку прийнято"}</h3>
        <p className="muted">
          {name.trim()}, {variant === "measure" && day ? `інженер приїде ${day.day}, ${day.date}, ${slot}. ` : ""}
          ми зв&apos;яжемося через {channel === "Дзвінок" ? "дзвінок" : channel} протягом робочого дня.
        </p>
        <p className="lead-form__demo mono">Демо-форма: дані нікуди не надсилались і ніде не зберігаються.</p>
        <button type="button" className="btn btn--line btn--sm" onClick={() => { setSent(false); setName(""); setPhone(""); setMsg(""); setDate(""); setSlot(""); }}>
          Нова заявка
        </button>
      </div>
    );
  }

  return (
    <form className={`lead-form${compact ? " lead-form--compact" : ""}`} onSubmit={submit} noValidate>
      <div className="lead-form__row">
        <div className={`field${errors.name ? " is-invalid" : ""}`} data-field="name">
          <label className="field__label" htmlFor={`${variant}-name`}>Ім&apos;я</label>
          <input id={`${variant}-name`} className="field__input" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} aria-describedby={errors.name ? `${variant}-name-e` : undefined} />
          {errors.name && <span className="field__err" id={`${variant}-name-e`}>{errors.name}</span>}
        </div>
        <div className={`field${errors.phone ? " is-invalid" : ""}`} data-field="phone">
          <label className="field__label" htmlFor={`${variant}-phone`}>Телефон</label>
          <input id={`${variant}-phone`} className="field__input" type="tel" inputMode="tel" autoComplete="tel" placeholder="+380" value={phone} onChange={(e) => setPhone(maskPhone(e.target.value))} aria-invalid={!!errors.phone} aria-describedby={errors.phone ? `${variant}-phone-e` : undefined} />
          {errors.phone && <span className="field__err" id={`${variant}-phone-e`}>{errors.phone}</span>}
        </div>
      </div>
      <div className="lead-form__row">
        <div className="field" data-field="interest">
          <Select label="Що плануєте" value={interest} options={INTERESTS} onChange={setInterest} invalid={!!errors.interest} />
          {errors.interest && <span className="field__err">{errors.interest}</span>}
        </div>
        {variant === "measure" ? (
          <div className="field" data-field="district">
            <Select label="Район" value={district} options={DISTRICTS} onChange={setDistrict} invalid={!!errors.district} />
            {errors.district && <span className="field__err">{errors.district}</span>}
          </div>
        ) : (
          <fieldset className="field field--chips">
            <legend className="field__label">Як зв&apos;язатися</legend>
            <div className="chips__row">
              {CHANNELS.map((c) => (
                <button key={c} type="button" className="chip" aria-pressed={c === channel} onClick={() => setChannel(c)}>
                  {c}
                </button>
              ))}
            </div>
          </fieldset>
        )}
      </div>
      {variant === "measure" && (
        <>
          <fieldset className={`field field--chips${errors.date ? " is-invalid" : ""}`} data-field="date">
            <legend className="field__label">Дата заміру</legend>
            <div className="days">
              {days.map((d) => (
                <button key={d.value} type="button" className="day" aria-pressed={d.value === date} onClick={() => setDate(d.value)}>
                  <span className="mono">{d.day}</span>
                  <span>{d.date}</span>
                </button>
              ))}
            </div>
            {errors.date && <span className="field__err">{errors.date}</span>}
          </fieldset>
          <fieldset className={`field field--chips${errors.slot ? " is-invalid" : ""}`} data-field="slot">
            <legend className="field__label">Зручний час</legend>
            <div className="chips__row">
              {SLOTS.map((s) => (
                <button key={s} type="button" className="chip" aria-pressed={s === slot} onClick={() => setSlot(s)}>
                  {s}
                </button>
              ))}
            </div>
            {errors.slot && <span className="field__err">{errors.slot}</span>}
          </fieldset>
        </>
      )}
      <div className="field">
        <label className="field__label" htmlFor={`${variant}-msg`}>Коментар <span className="muted">(необов&apos;язково)</span></label>
        <textarea id={`${variant}-msg`} className="field__input field__input--area" rows={3} value={msg} onChange={(e) => setMsg(e.target.value)} placeholder="Розміри, побажання, посилання на референси" />
      </div>
      <div className="lead-form__foot">
        <button type="submit" className="btn btn--dark">
          {variant === "measure" ? "Записатися на замір" : "Надіслати заявку"} <span className="btn__arrow" aria-hidden="true" />
        </button>
        <p className="lead-form__demo mono">Демо-форма: дані не надсилаються.</p>
      </div>
    </form>
  );
}
