"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { Logo } from "./Logo";
import { GROUPS, MATERIAL_NAV, NAV, SITE } from "@/data/site";
import { lockScroll } from "@/lib/scroll";
import { useFavorites } from "@/lib/favorites";
import { photo } from "@/lib/asset";
import { openSearch } from "./Search";

const norm = (p: string) => (p.endsWith("/") ? p : p + "/");
type Mega = "catalog" | "materials" | null;

const KIND_LABEL = { base: "Основа", surface: "Поверхні", detail: "Деталі" } as const;
// Демонстраційні зразки кольорів для меню матеріалів
const SWATCHES = ["#d9cbb4", "#b5875a", "#7a5a3c", "#3b3a36", "#e9e6df", "#8c8f86", "#c9c2b6", "#1f201e"];

export function Header() {
  const pathname = norm(usePathname() || "/");
  const [menu, setMenu] = useState(false);
  const [mega, setMega] = useState<Mega>(null);
  const [group, setGroup] = useState(GROUPS[0].slug);
  const [mOpen, setMOpen] = useState<string | null>(null); // розкритий пункт мобільного меню
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const fav = useFavorites();
  const burger = useRef<HTMLButtonElement>(null);
  const mnav = useRef<HTMLDivElement>(null);
  const timer = useRef<number>(0);
  const hoverAt = useRef(0);

  const isActive = useCallback((href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href)), [pathname]);

  // Нова сторінка — меню закриті (скидаємо під час рендеру, а не в ефекті)
  const [seenPath, setSeenPath] = useState(pathname);
  if (seenPath !== pathname) {
    setSeenPath(pathname);
    setMenu(false);
    setMega(null);
    setHidden(false);
  }

  // Ховаємо шапку при прокрутці вниз, показуємо при прокрутці вгору
  useEffect(() => {
    let last = window.scrollY;
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const y = window.scrollY;
        setSolid(y > 24);
        if (Math.abs(y - last) < 6) return;
        setHidden(y > last && y > 240);
        if (y > last && y > 240) setMega(null);
        last = y;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.header = hidden && !menu ? "hidden" : "shown";
  }, [hidden, menu]);

  // Mega Menu: Esc закриває
  useEffect(() => {
    if (!mega) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMega(null);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [mega]);

  // Мобільне меню: блок прокрутки фону, Esc, фокус лишається всередині
  useEffect(() => {
    if (!menu) return;
    lockScroll(true);
    const t = window.setTimeout(() => mnav.current?.querySelector<HTMLElement>("a, button")?.focus({ preventScroll: true }), 380);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenu(false);
        burger.current?.focus();
      }
      if (e.key === "Tab" && mnav.current) {
        const items = [burger.current, ...Array.from(mnav.current.querySelectorAll<HTMLElement>("a, button"))].filter(
          (el): el is HTMLElement => !!el && el.offsetParent !== null,
        );
        const i = items.indexOf(document.activeElement as HTMLElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          items[items.length - 1].focus();
        } else if (!e.shiftKey && i === items.length - 1) {
          e.preventDefault();
          items[0].focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      lockScroll(false);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  const openMega = (m: Mega, delay = 90) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      setMega((cur) => {
        if (cur !== m) hoverAt.current = performance.now();
        return m;
      });
    }, delay);
  };
  const closeMega = (delay = 200) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setMega(null), delay);
  };
  // Клік по стрілці одразу після наведення не повинен закривати меню
  const toggleMega = (m: Mega, now: number) => {
    if (now - hoverAt.current < 500 && mega === m) return;
    window.clearTimeout(timer.current);
    setMega((cur) => (cur === m ? null : m));
  };

  const g = GROUPS.find((x) => x.slug === group) ?? GROUPS[0];

  return (
    <>
      <a href="#main" className="skip-link">
        Перейти до змісту
      </a>
      <header
        className={`header${solid || menu || mega ? " is-solid" : ""}${hidden && !menu ? " is-hidden" : ""}${mega ? " has-mega" : ""}`}
        onMouseLeave={() => closeMega()}
        onMouseEnter={() => mega && window.clearTimeout(timer.current)}
      >
        <div className="wrap header__in">
          <Link href="/" className="header__logo" aria-current={pathname === "/" ? "page" : undefined} aria-label="LIGNAVEO — на головну">
            <Logo />
          </Link>

          <nav className="header__nav" aria-label="Розділи">
            {NAV.map((item) =>
              item.mega ? (
                <div key={item.href} className="header__item" onMouseEnter={() => openMega(item.mega!)}>
                  <Link href={item.href} className="header__link" aria-current={isActive(item.href) ? "page" : undefined}>
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    className={`header__caret${mega === item.mega ? " is-open" : ""}`}
                    aria-expanded={mega === item.mega}
                    aria-controls={`mega-${item.mega}`}
                    aria-label={`${item.label}: підрозділи`}
                    onClick={(e) => toggleMega(item.mega!, e.timeStamp)}
                  />
                </div>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="header__link"
                  aria-current={isActive(item.href) ? "page" : undefined}
                  onMouseEnter={() => closeMega(120)}
                >
                  {item.label}
                </Link>
              ),
            )}
          </nav>

          <div className="header__tools">
            <button type="button" className="icon-btn" aria-label="Пошук по сайту" onClick={() => openSearch()}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10.5" cy="10.5" r="6.5" />
                <path d="M15.5 15.5 21 21" />
              </svg>
            </button>
            <Link href="/favorites/" className="icon-btn" aria-label={`Обране: ${fav.length}`} aria-current={isActive("/favorites/") ? "page" : undefined}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2Z" />
              </svg>
              {fav.length > 0 && <span className="icon-btn__count">{fav.length}</span>}
            </Link>
            <Link href="/calculator/" className="btn btn--lime btn--sm header__cta" aria-current={isActive("/calculator/") ? "page" : undefined}>
              Розрахувати вартість
            </Link>
            <button
              ref={burger}
              type="button"
              className="burger"
              aria-expanded={menu}
              aria-controls="mnav"
              aria-label={menu ? "Закрити меню" : "Відкрити меню"}
              onClick={() => setMenu((v) => !v)}
            >
              <span className="burger__lines" aria-hidden="true">
                <i />
                <i />
              </span>
            </button>
          </div>
        </div>

        {/* Mega Menu: каталог */}
        <div
          id="mega-catalog"
          className={`mega${mega === "catalog" ? " is-open" : ""}`}
          inert={mega !== "catalog"}
          onMouseEnter={() => window.clearTimeout(timer.current)}
        >
          <div className="wrap mega__in mega__in--catalog">
            <div className="mega__cols">
              {GROUPS.map((grp, i) => (
                <div
                  key={grp.slug}
                  className={`mega__col${grp.slug === group ? " is-current" : ""}`}
                  style={{ "--i": i } as React.CSSProperties}
                  onMouseEnter={() => setGroup(grp.slug)}
                  onFocus={() => setGroup(grp.slug)}
                >
                  <Link href={`/catalog/${grp.slug}/`} className="mega__title">
                    <span className="mega__num">0{i + 1}</span>
                    {grp.label}
                  </Link>
                  <ul className="mega__list">
                    {grp.subs.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/catalog/${grp.slug}/${s.slug}/`}>{s.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mega__aside">
              <div className="mega__preview">
                {/* усі 4 обкладинки лежать стопкою — при наведенні на групу фото змінюється без завантаження */}
                {GROUPS.map((x) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={x.slug}
                    src={photo(`c-${x.slug}`).s}
                    alt=""
                    decoding="async"
                    className={x.slug === g.slug ? "is-on" : undefined}
                  />
                ))}
                <span className="mega__preview-cap" key={g.slug}>
                  <span className="mono">{g.label}</span>
                  <span>{g.lead}</span>
                </span>
              </div>
              <div className="mega__links">
                <Link href="/catalog/" className="mega__all">
                  Увесь каталог <span aria-hidden="true">→</span>
                </Link>
                <Link href="/calculator/" className="mega__all">
                  Калькулятор вартості <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Mega Menu: матеріали */}
        <div
          id="mega-materials"
          className={`mega${mega === "materials" ? " is-open" : ""}`}
          inert={mega !== "materials"}
          onMouseEnter={() => window.clearTimeout(timer.current)}
        >
          <div className="wrap mega__in mega__in--materials">
            <div className="mega__cols mega__cols--3">
              {(["base", "surface", "detail"] as const).map((kind, i) => (
                <div key={kind} className="mega__col" style={{ "--i": i } as React.CSSProperties}>
                  <span className="mega__title mega__title--static">
                    <span className="mega__num">0{i + 1}</span>
                    {KIND_LABEL[kind]}
                  </span>
                  <ul className="mega__list">
                    {MATERIAL_NAV.filter((m) => m.kind === kind).map((m) => (
                      <li key={m.slug}>
                        <Link href={`/materials/${m.slug}/`}>{m.label}</Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <div className="mega__aside mega__aside--swatch">
              <div className="mega__swatches" aria-hidden="true">
                {SWATCHES.map((c, i) => (
                  <span key={c} style={{ background: c, "--i": i } as React.CSSProperties} />
                ))}
              </div>
              <p className="mega__note">Декори, кольори й фактури — підберіть поєднання в інтерактивній лабораторії.</p>
              <Link href="/materials/" className="mega__all">
                Лабораторія матеріалів <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </header>
      <div className={`mega-shade${mega ? " is-on" : ""}`} aria-hidden="true" onMouseEnter={() => closeMega(60)} onClick={() => setMega(null)} />

      {/* Мобільне меню */}
      <div id="mnav" ref={mnav} className={`mnav${menu ? " is-open" : ""}`} aria-hidden={!menu} inert={!menu}>
        <nav aria-label="Мобільне меню" className="mnav__body">
          <ul className="mnav__list">
            {NAV.map((item, i) => (
              <li key={item.href} className="mnav__item" style={{ "--i": i } as React.CSSProperties}>
                {item.mega ? (
                  <>
                    <button
                      type="button"
                      className={`mnav__link mnav__link--acc${mOpen === item.mega ? " is-open" : ""}`}
                      aria-expanded={mOpen === item.mega}
                      onClick={() => setMOpen((v) => (v === item.mega ? null : item.mega!))}
                    >
                      <small aria-hidden="true">0{i + 1}</small>
                      {item.label}
                      <span className="mnav__plus" aria-hidden="true" />
                    </button>
                    <div className={`mnav__sub${mOpen === item.mega ? " is-open" : ""}`}>
                      <div className="mnav__sub-in">
                        <Link href={item.href} className="mnav__sublink mnav__sublink--all" onClick={() => setMenu(false)}>
                          {item.mega === "catalog" ? "Увесь каталог" : "Усі матеріали"} →
                        </Link>
                        {item.mega === "catalog"
                          ? GROUPS.map((grp) => (
                              <Link key={grp.slug} href={`/catalog/${grp.slug}/`} className="mnav__sublink" onClick={() => setMenu(false)}>
                                {grp.label}
                              </Link>
                            ))
                          : MATERIAL_NAV.map((m) => (
                              <Link key={m.slug} href={`/materials/${m.slug}/`} className="mnav__sublink" onClick={() => setMenu(false)}>
                                {m.label}
                              </Link>
                            ))}
                      </div>
                    </div>
                  </>
                ) : (
                  <Link href={item.href} className="mnav__link" aria-current={isActive(item.href) ? "page" : undefined} onClick={() => setMenu(false)}>
                    <small aria-hidden="true">0{i + 1}</small>
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <div className="mnav__foot">
          <Link href="/calculator/" className="btn btn--lime" onClick={() => setMenu(false)}>
            Розрахувати вартість
          </Link>
          <div className="mnav__info">
            <a href={SITE.phoneHref}>{SITE.phone}</a>
            <span>{SITE.address}, Київ</span>
            <span>Пн—Пт 09:00—19:00 · демо-контакти</span>
          </div>
        </div>
      </div>
    </>
  );
}
