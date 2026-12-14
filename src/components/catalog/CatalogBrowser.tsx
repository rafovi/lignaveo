"use client";

import { useMemo, useState } from "react";
import { GROUPS, MATERIAL_NAV } from "@/data/site";
import { PRICE_BANDS, PRODUCTS, STYLES, type Style } from "@/data/catalog";
import { ProductCard } from "./ProductCard";
import { ScrollRow } from "@/components/ui/ScrollRow";
import { Select } from "@/components/ui/Select";

const SORTS = [
  { value: "default", label: "Спершу рекомендовані" },
  { value: "asc", label: "Спершу дешевші" },
  { value: "desc", label: "Спершу дорожчі" },
];

/**
 * Каталог з фільтрами: група, підкатегорія, стиль, матеріал, ціна, сортування.
 * Фільтрує миттєво на сторінці; на сторінках групи/підкатегорії стартові значення беруться з адреси.
 */
export function CatalogBrowser({ group: g0 = "", sub: s0 = "" }: { group?: string; sub?: string }) {
  const [group, setGroup] = useState(g0);
  const [sub, setSub] = useState(s0);
  const [styles, setStyles] = useState<Style[]>([]);
  const [mats, setMats] = useState<string[]>([]);
  const [band, setBand] = useState("");
  const [sort, setSort] = useState("default");
  const [panel, setPanel] = useState(false);

  const g = GROUPS.find((x) => x.slug === group);
  const inGroup = useMemo(() => PRODUCTS.filter((p) => !group || p.group === group), [group]);
  const matOptions = useMemo(() => MATERIAL_NAV.filter((m) => inGroup.some((p) => p.materials.includes(m.slug as never))), [inGroup]);

  const list = useMemo(() => {
    const b = PRICE_BANDS.find((x) => x.id === band);
    const out = inGroup.filter(
      (p) =>
        (!sub || p.sub === sub) &&
        (!styles.length || styles.includes(p.style)) &&
        (!mats.length || mats.every((m) => p.materials.includes(m as never))) &&
        (!b || (p.price >= b.min && p.price < b.max)),
    );
    if (sort === "asc") out.sort((a, c) => a.price - c.price);
    if (sort === "desc") out.sort((a, c) => c.price - a.price);
    return out;
  }, [inGroup, sub, styles, mats, band, sort]);

  const active = styles.length + mats.length + (band ? 1 : 0);
  const toggle = <T,>(arr: T[], v: T) => (arr.includes(v) ? arr.filter((x) => x !== v) : [...arr, v]);
  const reset = () => {
    setStyles([]);
    setMats([]);
    setBand("");
    setSub("");
  };
  const sig = `${group}|${sub}|${styles}|${mats}|${band}|${sort}`;

  return (
    <div className="cat">
      <div className="cat__bar">
        <ScrollRow label="Розділи каталогу" className="cat__tabs">
          {!g0 && (
            <>
              <button type="button" className="tab" aria-pressed={!group} onClick={() => { setGroup(""); setSub(""); }}>
                Усі <sup>{PRODUCTS.length}</sup>
              </button>
              {GROUPS.map((x) => (
                <button key={x.slug} type="button" className="tab" aria-pressed={group === x.slug} onClick={() => { setGroup(x.slug); setSub(""); }}>
                  {x.label} <sup>{PRODUCTS.filter((p) => p.group === x.slug).length}</sup>
                </button>
              ))}
            </>
          )}
          {g0 && g && (
            <>
              <button type="button" className="tab" aria-pressed={!sub} onClick={() => setSub("")}>
                Усі <sup>{inGroup.length}</sup>
              </button>
              {g.subs.map((s) => {
                const n = inGroup.filter((p) => p.sub === s.slug).length;
                return (
                  <button key={s.slug} type="button" className="tab" aria-pressed={sub === s.slug} onClick={() => setSub(s.slug)} disabled={!n}>
                    {s.label} <sup>{n}</sup>
                  </button>
                );
              })}
            </>
          )}
        </ScrollRow>
        <div className="cat__tools">
          <button type="button" className={`cat__filter-btn${panel ? " is-on" : ""}`} aria-expanded={panel} aria-controls="cat-filters" onClick={() => setPanel((v) => !v)}>
            <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">
              <path d="M2 5h10M16 5h2M2 15h2M8 15h10" stroke="currentColor" fill="none" strokeWidth="1.4" />
              <circle cx="14" cy="5" r="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
              <circle cx="6" cy="15" r="2" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            Фільтри{active ? ` · ${active}` : ""}
          </button>
          <div className="cat__sort">
            <Select label="Сортування" value={sort} options={SORTS} onChange={setSort} />
          </div>
        </div>
      </div>

      <div className={`cat__filters${panel ? " is-open" : ""}`} id="cat-filters" inert={!panel}>
        <div className="cat__filters-in">
          <fieldset className="chips">
            <legend className="mono">Стиль</legend>
            <div className="chips__row">
              {STYLES.map((s) => (
                <button key={s.id} type="button" className="chip" aria-pressed={styles.includes(s.id)} onClick={() => setStyles((v) => toggle(v, s.id))}>
                  {s.label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="chips">
            <legend className="mono">Матеріал</legend>
            <div className="chips__row">
              {matOptions.map((m) => (
                <button key={m.slug} type="button" className="chip" aria-pressed={mats.includes(m.slug)} onClick={() => setMats((v) => toggle(v, m.slug))}>
                  {m.label}
                </button>
              ))}
            </div>
          </fieldset>
          <fieldset className="chips">
            <legend className="mono">Ціна, від</legend>
            <div className="chips__row">
              {PRICE_BANDS.map((b) => (
                <button key={b.id} type="button" className="chip" aria-pressed={band === b.id} onClick={() => setBand((v) => (v === b.id ? "" : b.id))}>
                  {b.label}
                </button>
              ))}
            </div>
          </fieldset>
        </div>
      </div>

      <div className="cat__count">
        <p className="mono" aria-live="polite">
          {list.length} {plural(list.length, ["рішення", "рішення", "рішень"])}
        </p>
        {(active > 0 || (sub && !s0)) && (
          <button type="button" className="link-line cat__reset" onClick={reset}>
            Скинути фільтри
          </button>
        )}
      </div>

      {list.length ? (
        <ul className="pgrid" key={sig}>
          {list.map((p, i) => (
            <li key={p.slug} style={{ "--i": Math.min(i, 8) } as React.CSSProperties}>
              <ProductCard p={p} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="cat__empty">
          <p className="t-3">Таких рішень у каталозі поки немає</p>
          <p className="muted">Але ми виготовляємо за індивідуальним проєктом — спробуйте змінити фільтри або опишіть задачу в заявці.</p>
          <button type="button" className="btn btn--dark btn--sm" onClick={reset}>
            Скинути фільтри
          </button>
        </div>
      )}
    </div>
  );
}

export function plural(n: number, f: [string, string, string]) {
  const a = n % 10;
  const b = n % 100;
  if (a === 1 && b !== 11) return f[0];
  if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return f[1];
  return f[2];
}
