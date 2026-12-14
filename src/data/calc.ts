// Калькулятор вартості (демо): ставки й коефіцієнти вигадані для портфоліо, але розумні для ринку Києва.
// Розрахунок — чиста функція, тож однаково працює на сторінці калькулятора і в міні-калькуляторі на головній.

export type Choice = { id: string; label: string; k: number; note?: string };
export type Range = { min: number; max: number; step: number; unit: string; def: number };
export type Toggle = { id: string; label: string; price: number; per?: "unit" };

export type CalcType = {
  id: "kitchen" | "wardrobe" | "walkin" | "bath" | "tv";
  label: string;
  short: string;
  amount: Range & { label: string };
  base: number; // ₴ за одиницю amount
  layout?: { label: string; options: Choice[] };
  facade: { label: string; options: Choice[] };
  top?: { label: string; options: (Choice & { perUnit: number })[] };
  hardware: { label: string; options: Choice[] };
  extras: Toggle[];
  weeks: [number, number];
};

export const CALC: CalcType[] = [
  {
    id: "kitchen", label: "Кухня", short: "Кухня",
    amount: { label: "Довжина кухні", min: 2, max: 9, step: 0.2, unit: "м.п.", def: 3.6 },
    base: 19000,
    layout: {
      label: "Планування",
      options: [
        { id: "line", label: "Пряма", k: 1 },
        { id: "corner", label: "Кутова", k: 1.06, note: "кутова секція з механізмом" },
        { id: "u", label: "П-подібна", k: 1.1 },
        { id: "island", label: "З островом", k: 1.18, note: "острів рахується окремо" },
      ],
    },
    facade: {
      label: "Фасади",
      options: [
        { id: "dsp", label: "ДСП", k: 0.82 },
        { id: "mdf", label: "МДФ фарбований", k: 1 },
        { id: "shpon", label: "Шпон", k: 1.34 },
        { id: "masyv", label: "Масив", k: 1.62 },
      ],
    },
    top: {
      label: "Стільниця",
      options: [
        { id: "hpl", label: "HPL", k: 1, perUnit: 2400 },
        { id: "akryl", label: "Акриловий камінь", k: 1, perUnit: 9500 },
        { id: "kvarts", label: "Кварц", k: 1, perUnit: 12000 },
        { id: "masyv", label: "Масив дуба", k: 1, perUnit: 8600 },
      ],
    },
    hardware: {
      label: "Фурнітура",
      options: [
        { id: "base", label: "Базова з доводчиками", k: 1 },
        { id: "premium", label: "Преміум, повний виліт", k: 1.12 },
        { id: "handleless", label: "Без ручок (профіль)", k: 1.18 },
      ],
    },
    extras: [
      { id: "light", label: "LED-підсвітка робочої зони", price: 1200, per: "unit" },
      { id: "organizers", label: "Організація шухляд", price: 6500 },
      { id: "tall", label: "Верхній ряд до стелі", price: 3400, per: "unit" },
      { id: "backsplash", label: "Фартух з матеріалу стільниці", price: 4200, per: "unit" },
    ],
    weeks: [4, 7],
  },
  {
    id: "wardrobe", label: "Шафа", short: "Шафа",
    amount: { label: "Ширина шафи", min: 1, max: 6, step: 0.1, unit: "м", def: 2.4 },
    base: 20000,
    layout: {
      label: "Тип",
      options: [
        { id: "kupe", label: "Купе", k: 1 },
        { id: "swing", label: "Розпашна", k: 1.04 },
        { id: "built", label: "Вбудована в нішу", k: 0.92, note: "без бокових стінок" },
      ],
    },
    facade: {
      label: "Фасади",
      options: [
        { id: "dsp", label: "ДСП", k: 0.85 },
        { id: "mdf", label: "МДФ фарбований", k: 1 },
        { id: "mirror", label: "Дзеркало / скло", k: 1.08 },
        { id: "shpon", label: "Шпон", k: 1.32 },
      ],
    },
    hardware: {
      label: "Наповнення",
      options: [
        { id: "base", label: "Полиці й штанга", k: 1 },
        { id: "plus", label: "+ шухляди й кошики", k: 1.14 },
        { id: "full", label: "Повна система з пантографом", k: 1.26 },
      ],
    },
    extras: [
      { id: "light", label: "LED-підсвітка", price: 900, per: "unit" },
      { id: "ceiling", label: "До стелі з антресолями", price: 2800, per: "unit" },
      { id: "shoes", label: "Секція для взуття", price: 4800 },
    ],
    weeks: [3, 5],
  },
  {
    id: "walkin", label: "Гардеробна", short: "Гардеробна",
    amount: { label: "Довжина стін зі зберіганням", min: 2, max: 14, step: 0.2, unit: "м.п.", def: 5 },
    base: 16000,
    layout: {
      label: "Система",
      options: [
        { id: "body", label: "Корпусна ДСП", k: 1 },
        { id: "frame", label: "Металева рамна", k: 0.86 },
        { id: "shpon", label: "Корпусна зі шпоном", k: 1.38 },
      ],
    },
    facade: {
      label: "Двері",
      options: [
        { id: "none", label: "Відкрита", k: 0.9 },
        { id: "partial", label: "Частково закрита", k: 1 },
        { id: "glass", label: "Скляні фасади", k: 1.16 },
      ],
    },
    hardware: {
      label: "Наповнення",
      options: [
        { id: "base", label: "Полиці й штанги", k: 1 },
        { id: "plus", label: "+ шухляди й тримачі", k: 1.12 },
        { id: "full", label: "Повна система", k: 1.24 },
      ],
    },
    extras: [
      { id: "island", label: "Острів-комод з шухлядами", price: 26000 },
      { id: "light", label: "LED у полицях і штангах", price: 1400, per: "unit" },
      { id: "mirror", label: "Дзеркало в повний зріст", price: 7200 },
      { id: "sensor", label: "Світло з датчиком руху", price: 2600 },
    ],
    weeks: [4, 7],
  },
  {
    id: "bath", label: "Ванна кімната", short: "Ванна",
    amount: { label: "Ширина тумби", min: 0.6, max: 2.4, step: 0.1, unit: "м", def: 1.2 },
    base: 17000,
    layout: {
      label: "Монтаж",
      options: [
        { id: "hang", label: "Підвісна", k: 1 },
        { id: "floor", label: "Підлогова", k: 0.94 },
      ],
    },
    facade: {
      label: "Фасади",
      options: [
        { id: "hpl", label: "HPL", k: 0.9 },
        { id: "mdf", label: "МДФ фарбований", k: 1 },
        { id: "shpon", label: "Шпон з вологостійким лаком", k: 1.3 },
      ],
    },
    top: {
      label: "Стільниця",
      options: [
        { id: "hpl", label: "HPL", k: 1, perUnit: 2400 },
        { id: "akryl", label: "Акриловий камінь з раковиною", k: 1, perUnit: 14000 },
        { id: "kvarts", label: "Кварц", k: 1, perUnit: 12000 },
      ],
    },
    hardware: {
      label: "Шухляди",
      options: [
        { id: "doors", label: "Дверцята", k: 1 },
        { id: "drawers", label: "Шухляди з доводчиками", k: 1.12 },
      ],
    },
    extras: [
      { id: "tall", label: "Пенал до стелі", price: 16000 },
      { id: "mirror", label: "Дзеркальна шафа з підсвіткою", price: 12500 },
      { id: "light", label: "Підсвітка цоколя", price: 1800 },
    ],
    weeks: [3, 5],
  },
  {
    id: "tv", label: "ТВ-зона", short: "ТВ-зона",
    amount: { label: "Ширина зони", min: 1.2, max: 6, step: 0.1, unit: "м", def: 3 },
    base: 11000,
    layout: {
      label: "Формат",
      options: [
        { id: "console", label: "Тумба", k: 0.7 },
        { id: "panel", label: "Тумба + стінова панель", k: 1 },
        { id: "wall", label: "Стіна-стелаж до стелі", k: 1.35 },
      ],
    },
    facade: {
      label: "Матеріал",
      options: [
        { id: "mdf", label: "МДФ фарбований", k: 1 },
        { id: "shpon", label: "Шпон", k: 1.3 },
        { id: "slats", label: "Рейки", k: 1.22 },
      ],
    },
    hardware: {
      label: "Відкривання",
      options: [
        { id: "handles", label: "З ручками", k: 1 },
        { id: "push", label: "Натисканням", k: 1.06 },
      ],
    },
    extras: [
      { id: "light", label: "Підсвітка ніш", price: 900, per: "unit" },
      { id: "fire", label: "Ніша під електрокамін", price: 14000 },
      { id: "cables", label: "Прихований кабель-канал", price: 2400 },
    ],
    weeks: [3, 5],
  },
];

export type CalcState = {
  type: CalcType["id"];
  amount: number;
  layout: string;
  facade: string;
  top: string;
  hardware: string;
  extras: string[];
  install: boolean;
};

export const calcType = (id: string) => CALC.find((c) => c.id === id) ?? CALC[0];

export function defaultState(id: CalcType["id"] = "kitchen"): CalcState {
  const t = calcType(id);
  return {
    type: t.id,
    amount: t.amount.def,
    layout: t.layout?.options[0].id ?? "",
    facade: t.facade.options[Math.min(1, t.facade.options.length - 1)].id,
    top: t.top?.options[0].id ?? "",
    hardware: t.hardware.options[0].id,
    extras: [],
    install: true,
  };
}

export type CalcLine = { label: string; value: number };
export type CalcResult = { total: number; min: number; max: number; lines: CalcLine[]; weeks: [number, number] };

const pick = <T extends { id: string }>(list: T[] | undefined, id: string) => list?.find((o) => o.id === id) ?? list?.[0];
const round = (n: number, to = 100) => Math.round(n / to) * to;

/** Перша літера мала, але абревіатури (ДСП, МДФ, HPL) лишаються великими. */
const lc = (s: string) => {
  const w = s.split(" ")[0];
  return w.length > 1 && w === w.toUpperCase() ? s : s[0].toLowerCase() + s.slice(1);
};

export function calculate(s: CalcState): CalcResult {
  const t = calcType(s.type);
  const a = s.amount;
  const layout = pick(t.layout?.options, s.layout);
  const facade = pick(t.facade.options, s.facade)!;
  const hw = pick(t.hardware.options, s.hardware)!;
  const top = pick(t.top?.options, s.top);

  const body = round(t.base * a * (layout?.k ?? 1) * 0.42);
  const fac = round(t.base * a * (layout?.k ?? 1) * 0.58 * facade.k);
  const hardware = round((body + fac) * (hw.k - 1) + t.base * a * 0.06);
  const lines: CalcLine[] = [
    { label: "Корпус і конструкція", value: body },
    { label: `Фасади: ${lc(facade.label)}`, value: fac },
    { label: `${t.hardware.label}: ${lc(hw.label)}`, value: hardware },
  ];
  if (top) {
    // для острова стільниця більша приблизно на 40%
    const kTop = s.type === "kitchen" && s.layout === "island" ? 1.4 : 1;
    lines.push({ label: `Стільниця: ${lc(top.label)}`, value: round(top.perUnit * a * kTop) });
  }
  for (const id of s.extras) {
    const x = t.extras.find((e) => e.id === id);
    if (x) lines.push({ label: x.label, value: round(x.per === "unit" ? x.price * a : x.price) });
  }
  const sub = lines.reduce((sum, l) => sum + l.value, 0);
  lines.push({ label: "Замір і 3D-проєкт", value: 0 });
  if (s.install) lines.push({ label: "Доставка й монтаж", value: round(sub * 0.08) });
  const total = lines.reduce((sum, l) => sum + l.value, 0);
  const w = t.weeks;
  const extraWeeks = facade.k > 1.25 ? 1 : 0;
  return { total, min: round(total * 0.9, 1000), max: round(total * 1.12, 1000), lines, weeks: [w[0] + extraWeeks, w[1] + extraWeeks] };
}

/** Ціни «від» для сторінки цін — з тієї ж формули. */
export function priceFrom(id: CalcType["id"]) {
  const t = calcType(id);
  const s: CalcState = { ...defaultState(id), amount: 1, facade: t.facade.options[0].id, install: false };
  return calculate(s).total;
}
