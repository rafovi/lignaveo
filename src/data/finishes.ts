// Оздоблення для SVG-конструктора виробу і калькулятора.
// Колір — запасний варіант і тон для ліній; tex — фото-текстура з public/img (s-*.webp), якщо є.

export type Finish = { id: string; label: string; color: string; tex?: string; dark?: boolean; k: number };

/** Фасади: k — множник ціни відносно базового фарбованого МДФ. */
export const FACADES: Finish[] = [
  { id: "milk", label: "МДФ, молочний мат", color: "#ebe6dc", k: 1 },
  { id: "graphite", label: "МДФ, графіт мат", color: "#2b2c29", dark: true, k: 1 },
  { id: "sage", label: "МДФ, шавлія", color: "#9ea48d", k: 1.04 },
  { id: "clay", label: "МДФ, глина", color: "#b69f88", k: 1.04 },
  { id: "oak-light", label: "Шпон дуба, світлий", color: "#d8bf9c", tex: "s-oak-light", k: 1.32 },
  { id: "oak-smoked", label: "Шпон дуба, копчений", color: "#6e5440", tex: "s-oak-smoked", dark: true, k: 1.38 },
  { id: "walnut", label: "Шпон горіха", color: "#5c3d28", tex: "s-walnut", dark: true, k: 1.46 },
  { id: "elm", label: "Шпон в'яза", color: "#c9a47e", tex: "s-elm", k: 1.42 },
];

/** Корпус. */
export const BODIES: Finish[] = [
  { id: "white", label: "ДСП, білий", color: "#efede8", k: 1 },
  { id: "graphite", label: "ДСП, графіт", color: "#3a3b37", dark: true, k: 1 },
  { id: "oak", label: "ДСП, дуб натуральний", color: "#cdb08a", tex: "s-oak-light", k: 1.06 },
];

/** Стільниці: k — множник ціни стільниці відносно HPL. */
export const TOPS: Finish[] = [
  { id: "hpl-stone", label: "HPL, сірий камінь", color: "#b7b4ad", tex: "s-plaster", k: 1 },
  { id: "acryl-cream", label: "Акриловий камінь, кремовий", color: "#e5dfd2", tex: "s-stone-cream", k: 2.1 },
  { id: "quartz-white", label: "Кварц, білий з прожилками", color: "#ecebe8", tex: "s-marble-white", k: 2.9 },
  { id: "quartz-grey", label: "Кварц, сірий мармур", color: "#c9c7c3", tex: "s-marble-grey", k: 2.9 },
  { id: "quartz-black", label: "Кварц, чорний мармур", color: "#1c1c1b", tex: "s-marble-black", dark: true, k: 3.1 },
  { id: "oak-solid", label: "Масив дуба", color: "#c8a57d", tex: "s-oak-light", k: 2.4 },
];

/** Ручки: k — доплата за один фасад, ₴. */
export const HANDLES: Finish[] = [
  { id: "gola", label: "Без ручок (профіль)", color: "#1f201e", k: 520 },
  { id: "black", label: "Скоба, чорна", color: "#151514", k: 260 },
  { id: "brass", label: "Скоба, латунь", color: "#b8954f", k: 410 },
  { id: "steel", label: "Скоба, сталь", color: "#a9aba7", k: 300 },
];

export const finishById = (list: Finish[], id: string) => list.find((f) => f.id === id) ?? list[0];
