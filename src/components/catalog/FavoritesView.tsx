"use client";

import Link from "next/link";
import { useFavorites, clearFavorites } from "@/lib/favorites";
import { useConfigs, removeConfig } from "@/lib/configs";
import { useMounted } from "@/components/ui/useMounted";
import { PRODUCTS, formatUAH, productBySlug, productHref } from "@/data/catalog";
import { PROJECTS, projectHref } from "@/data/projects";
import { FACADES, BODIES, TOPS, HANDLES, finishById } from "@/data/finishes";
import { ProductCard } from "./ProductCard";
import { Photo } from "@/components/Photo";
import { FavButton } from "@/components/ui/FavButton";

/** Обране: вироби, проєкти й збережені конфігурації (усе з localStorage цього браузера). */
export function FavoritesView() {
  const mounted = useMounted();
  const fav = useFavorites();
  const configs = useConfigs();
  if (!mounted) return <div className="favs favs--loading" aria-busy="true" />;

  const prods = PRODUCTS.filter((p) => fav.includes(`prod:${p.slug}`));
  const projs = PROJECTS.filter((p) => fav.includes(`proj:${p.slug}`));
  const empty = !prods.length && !projs.length && !configs.length;

  if (empty)
    return (
      <div className="favs__empty">
        <p className="t-3">Тут поки порожньо</p>
        <p className="muted">Натискайте ♡ на картках виробів і проєктів або збережіть конфігурацію в конструкторі — усе з&apos;явиться тут і залишиться в цьому браузері.</p>
        <Link href="/catalog/" className="btn btn--dark">
          До каталогу <span className="btn__arrow" aria-hidden="true" />
        </Link>
      </div>
    );

  return (
    <div className="favs">
      {configs.length > 0 && (
        <section className="favs__block" aria-labelledby="fav-cfg">
          <h2 className="favs__h mono" id="fav-cfg">
            Збережені конфігурації · {configs.length}
          </h2>
          <ul className="favs__configs">
            {configs.map((s) => {
              const p = productBySlug(s.slug);
              if (!p) return null;
              const rows = [
                ["Розмір", `${s.config.w} × ${s.config.h} × ${s.config.d} мм`],
                ["Фасади", finishById(FACADES, s.config.facade).label],
                ["Корпус", finishById(BODIES, s.config.body).label],
                ...(s.config.top ? [["Стільниця", finishById(TOPS, s.config.top).label]] : []),
                ["Ручки", finishById(HANDLES, s.config.handle).label],
                ...(s.config.options.length ? [["Опції", s.config.options.join(", ")]] : []),
              ];
              return (
                <li key={s.id} className="fcfg">
                  <Link href={productHref(p)} className="fcfg__photo" tabIndex={-1} aria-hidden="true">
                    <Photo name={p.photo} alt="" sizes="200px" />
                  </Link>
                  <div className="fcfg__body">
                    <Link href={productHref(p)} className="t-3 fcfg__title">
                      {s.title}
                    </Link>
                    <dl>
                      {rows.map(([k, v]) => (
                        <div key={k}>
                          <dt className="mono">{k}</dt>
                          <dd>{v}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="fcfg__side">
                    <strong>{formatUAH(s.price)}</strong>
                    <span className="mono">{new Date(s.at).toLocaleDateString("uk-UA")}</span>
                    <button type="button" className="link-line" onClick={() => removeConfig(s.id)}>
                      Видалити
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      )}
      {prods.length > 0 && (
        <section className="favs__block" aria-labelledby="fav-prod">
          <h2 className="favs__h mono" id="fav-prod">
            Вироби · {prods.length}
          </h2>
          <ul className="pgrid">
            {prods.map((p, i) => (
              <li key={p.slug} style={{ "--i": i } as React.CSSProperties}>
                <ProductCard p={p} />
              </li>
            ))}
          </ul>
        </section>
      )}
      {projs.length > 0 && (
        <section className="favs__block" aria-labelledby="fav-proj">
          <h2 className="favs__h mono" id="fav-proj">
            Проєкти · {projs.length}
          </h2>
          <ul className="pgrid">
            {projs.map((p, i) => (
              <li key={p.slug} style={{ "--i": i } as React.CSSProperties}>
                <article className="pcard">
                  <Link href={projectHref(p)} className="pcard__link">
                    <Photo name={p.cover} alt={p.title} className="pcard__photo" sizes="(max-width: 639px) 100vw, 33vw" />
                    <span className="pcard__meta mono">
                      <span>{p.place}</span>
                      <span>{p.year}</span>
                    </span>
                    <h3 className="pcard__title t-3">{p.title}</h3>
                    <p className="pcard__lead">{p.lead}</p>
                  </Link>
                  <div className="pcard__fav">
                    <FavButton id={`proj:${p.slug}`} title={p.title} />
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </section>
      )}
      {(prods.length > 0 || projs.length > 0) && (
        <button type="button" className="link-line favs__clear" onClick={clearFavorites}>
          Очистити обране
        </button>
      )}
    </div>
  );
}
