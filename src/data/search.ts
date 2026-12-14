import { GROUPS, MATERIAL_NAV, SECTION_LABELS } from "./site";
import { PRODUCTS, productHref, subOf } from "./catalog";
import { PROJECTS, projectHref } from "./projects";

export type SearchEntry = { title: string; href: string; kind: string; text?: string };

/** Індекс пошуку: розділи, категорії, матеріали. Плюс вироби й проєкти. */
export function baseIndex(): SearchEntry[] {
  const out: SearchEntry[] = [];
  for (const [href, title] of Object.entries(SECTION_LABELS)) out.push({ title, href, kind: "Розділ" });
  for (const g of GROUPS) {
    out.push({ title: g.label, href: `/catalog/${g.slug}/`, kind: "Каталог", text: g.lead });
    for (const s of g.subs) out.push({ title: s.label, href: `/catalog/${g.slug}/${s.slug}/`, kind: g.short });
  }
  for (const m of MATERIAL_NAV) out.push({ title: m.label, href: `/materials/${m.slug}/`, kind: "Матеріал" });
  for (const p of PRODUCTS)
    out.push({ title: p.title, href: productHref(p), kind: subOf(p.group, p.sub)?.label ?? "Виріб", text: `${p.lead} ${p.materials.map((k) => MATERIAL_NAV.find((m) => m.slug === k)?.label).join(" ")}` });
  for (const p of PROJECTS) out.push({ title: p.title, href: projectHref(p), kind: "Проєкт", text: `${p.place} ${p.lead}` });
  return out;
}
