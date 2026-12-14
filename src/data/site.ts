// Все контакты ДЕМОНСТРАЦИОННЫЕ: LIGNAVEO — вымышленный бренд для портфолио.
// Адрес — условная точка в Киеве (не адрес существующей мебельной компании).

const origin = process.env.NEXT_PUBLIC_SITE_ORIGIN || "https://rafovi.github.io";

export const SITE = {
  name: "LIGNAVEO",
  tagline: "Custom Furniture",
  fullName: "LIGNAVEO — Custom Furniture",
  origin,
  url: origin + (process.env.NEXT_PUBLIC_BASE_PATH || ""),
  city: "Київ",
  address: "просп. Берестейський, 00",
  addressNote: "Шоурум і виробництво (демо-адреса)",
  coords: { lat: 50.4565, lng: 30.4285 },
  phone: "+380 00 000 00 00",
  phoneHref: "tel:+380000000000",
  email: "studio@lignaveo.example",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Pinterest", href: "https://www.pinterest.com/" },
    { label: "Telegram", href: "https://t.me/" },
  ],
  hours: [
    { days: "Пн — Пт", time: "09:00 — 19:00" },
    { days: "Сб", time: "10:00 — 16:00" },
    { days: "Нд", time: "за попереднім записом" },
  ],
};

export type SubCat = { slug: string; label: string };
export type Group = { slug: string; label: string; short: string; lead: string; subs: SubCat[] };

/** Структура каталогу: 4 групи з підкатегоріями (адреси /catalog/<група>/<підкатегорія>/). */
export const GROUPS: Group[] = [
  {
    slug: "kukhni",
    label: "Кухні",
    short: "Кухні",
    lead: "Від компактної прямої до кухні з островом — під ваше планування і звички.",
    subs: [
      { slug: "pryami", label: "Прямі кухні" },
      { slug: "kutovi", label: "Кутові кухні" },
      { slug: "p-podibni", label: "П-подібні кухні" },
      { slug: "z-ostrovom", label: "Кухні з островом" },
      { slug: "kompaktni", label: "Компактні кухні" },
    ],
  },
  {
    slug: "shafy",
    label: "Шафи й гардеробні",
    short: "Шафи",
    lead: "Системи зберігання від підлоги до стелі, розраховані до міліметра.",
    subs: [
      { slug: "kupe", label: "Шафи-купе" },
      { slug: "rozpashni", label: "Розпашні шафи" },
      { slug: "vbudovani", label: "Вбудовані шафи" },
      { slug: "harderobni", label: "Гардеробні системи" },
    ],
  },
  {
    slug: "kimnaty",
    label: "Меблі по кімнатах",
    short: "Кімнати",
    lead: "Цілісні рішення для кожного простору — від спальні до шоуруму.",
    subs: [
      { slug: "spalnia", label: "Спальня" },
      { slug: "vitalnia", label: "Вітальня" },
      { slug: "vanna", label: "Ванна кімната" },
      { slug: "peredpokii", label: "Передпокій" },
      { slug: "dytiacha", label: "Дитяча" },
      { slug: "kabinet", label: "Кабінет" },
      { slug: "ofis", label: "Офіс" },
      { slug: "komertsiia", label: "Комерційні приміщення" },
    ],
  },
  {
    slug: "vyroby",
    label: "Окремі вироби",
    short: "Вироби",
    lead: "Комоди, столи, стелажі й ТВ-зони за індивідуальними розмірами.",
    subs: [
      { slug: "komody", label: "Комоди й тумби" },
      { slug: "stoly", label: "Столи" },
      { slug: "stelazhi", label: "Стелажі" },
      { slug: "tv-zony", label: "ТВ-зони" },
      { slug: "lizhka", label: "Ліжка" },
    ],
  },
];

export type MaterialNav = { slug: string; label: string; kind: "base" | "surface" | "detail" };

/** Розділи матеріалів (адреси /materials/<розділ>/). */
export const MATERIAL_NAV: MaterialNav[] = [
  { slug: "dsp", label: "ДСП", kind: "base" },
  { slug: "mdf", label: "МДФ", kind: "base" },
  { slug: "masyv", label: "Натуральне дерево", kind: "base" },
  { slug: "shpon", label: "Шпон", kind: "base" },
  { slug: "hpl", label: "HPL-пластик", kind: "surface" },
  { slug: "sklo", label: "Скло", kind: "surface" },
  { slug: "metal", label: "Метал", kind: "surface" },
  { slug: "akryl-kamin", label: "Штучний камінь", kind: "surface" },
  { slug: "kvarts", label: "Кварцові стільниці", kind: "surface" },
  { slug: "fasady", label: "Фасади", kind: "detail" },
  { slug: "furnitura", label: "Фурнітура", kind: "detail" },
  { slug: "ruchky", label: "Ручки", kind: "detail" },
  { slug: "mekhanizmy", label: "Механізми відкривання", kind: "detail" },
];

export type NavItem = { label: string; href: string; mega?: "catalog" | "materials" };

export const NAV: NavItem[] = [
  { label: "Каталог", href: "/catalog/", mega: "catalog" },
  { label: "Матеріали", href: "/materials/", mega: "materials" },
  { label: "Проєкти", href: "/projects/" },
  { label: "Ціни", href: "/prices/" },
  { label: "Про компанію", href: "/about/" },
  { label: "Контакти", href: "/contacts/" },
];

/** Назви розділів для переходу між сторінками. */
export const SECTION_LABELS: Record<string, string> = {
  "/": "Головна",
  "/catalog/": "Каталог меблів",
  "/materials/": "Матеріали",
  "/projects/": "Наші проєкти",
  "/prices/": "Ціни",
  "/calculator/": "Калькулятор вартості",
  "/about/": "Про компанію",
  "/contacts/": "Контакти",
  "/favorites/": "Обране",
};
