"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import drawing from "@/data/hero-lines.json";
import { photo } from "@/lib/asset";
import { GROUPS } from "@/data/site";

const W = drawing.w;
const H = drawing.h;
const DIM_X = 4200; // ширина кухні на кресленні, мм
const DIM_Y = 2800; // висота, мм
const DOORS = 4; // «фасади», що піднімаються над фото

const fmt = (n: number) => Math.round(n).toLocaleString("uk-UA").replace(/ |,/g, " ");

/**
 * Перший екран «Креслення → інтер'єр».
 * Креслення, зняте з самого фото, малюється лініями; розмірні виноски рахують міліметри;
 * потім фасади піднімаються, як на підйомному механізмі, і відкривають живий інтер'єр.
 */
export function Hero() {
  const root = useRef<HTMLElement>(null);
  const frame = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [lines, setLines] = useState(false); // перемикач «Креслення» після анімації
  // етап анімації: pre — до запуску, run — іде, done — завершено (класи керує React, щоб не губились при перерендері)
  const [phase, setPhase] = useState<"pre" | "run" | "done">("pre");
  const done = phase === "done";
  const p = photo("hero");

  // Товщина ліній однакова на будь-якому екрані: SVG масштабується як object-fit: cover
  useEffect(() => {
    const el = frame.current;
    const s = svg.current;
    if (!el || !s) return;
    const ro = new ResizeObserver(() => {
      const k = Math.max(el.clientWidth / W, el.clientHeight / H);
      s.style.setProperty("--sw", String(1.3 / k));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const q = gsap.utils.selector(el);
    const counters = q<HTMLElement>("[data-count]");
    const setCounts = (k: number) =>
      counters.forEach((c) => (c.textContent = fmt(Number(c.dataset.count) * k)));

    if (reduce) {
      setCounts(1);
      const r = requestAnimationFrame(() => setPhase("done"));
      return () => cancelAnimationFrame(r);
    }

    // фото — розпаковуємо заздалегідь, щоб «підйом» фасадів не смикався
    const ready = img.current?.decode ? img.current.decode().catch(() => undefined) : Promise.resolve();
    const fonts = document.fonts?.ready ?? Promise.resolve();

    let tlRef: gsap.core.Timeline | null = null;
    const ctx = gsap.context(() => {
      const strokes = q<SVGGeometryElement>(".hero__lines [data-s]");
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tlRef = tl;
      setPhase("run");

      // текст
      tl.fromTo(q(".hero__title-line > span"), { yPercent: 108, y: 0 }, { yPercent: 0, y: 0, duration: 1.1, stagger: 0.09 }, 0.15)
        .fromTo(q(".hero__fade"), { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.9, stagger: 0.08 }, 0.55);

      // розмірні виноски і лічильники міліметрів
      const cnt = { k: 0 };
      tl.fromTo(q(".dim__line"), { scale: 0 }, { scale: 1, duration: 1.3, ease: "power2.inOut" }, 0.1)
        .fromTo(q(".dim__label"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 0.25)
        .to(cnt, { k: 1, duration: 1.5, ease: "power2.inOut", onUpdate: () => setCounts(cnt.k) }, 0.1);

      // лінії креслення
      tl.fromTo(
        strokes,
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut", stagger: { each: 1.45 / strokes.length } },
        0.25,
      );
      tl.addLabel("drawn", ">-0.25");

      // чекаємо фото і шрифти, далі — підйом фасадів
      tl.add(() => {
        tl.pause();
        Promise.all([ready, fonts]).then(() => tl.play());
      }, "drawn");
      tl.to(q(".hero__door"), { yPercent: -101, duration: 1.15, ease: "power3.inOut", stagger: 0.085 }, "drawn+=0.02")
        .fromTo(img.current, { scale: 1.12 }, { scale: 1, duration: 2.2, ease: "power2.out" }, "drawn+=0.02")
        .to(q(".hero__lines"), { color: "#f2efe8", duration: 0.6, ease: "none" }, "drawn+=0.1")
        .to(q(".hero__lines"), { opacity: 0, duration: 1.1, ease: "power1.in" }, "drawn+=1.0")
        .fromTo(q(".hero__stamp"), { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.8 }, "drawn+=1.0")
        .add(() => {
          // прибираємо зайві шари, щоб прокрутка лишалась легкою
          gsap.set([img.current, q(".hero__lines")], { clearProps: "all" });
          setPhase("done");
        });
    }, el);

    // запобіжник: на дуже повільному пристрої одразу показуємо кінцевий кадр
    const safety = window.setTimeout(() => tlRef?.progress(1), 9000);
    return () => {
      window.clearTimeout(safety);
      ctx.revert();
    };
  }, []);

  return (
    <section className={`hero grid-paper${phase === "pre" ? "" : ` is-${phase}`}${lines ? " show-lines" : ""}`} ref={root} aria-labelledby="hero-title">
      <div className="hero__text">
        <p className="eyebrow hero__fade">Меблі на замовлення · Київ</p>
        <h1 className="hero__title" id="hero-title">
          <span className="hero__title-line">
            <span>Креслимо,</span>
          </span>
          <span className="hero__title-line">
            <span>виготовляємо,</span>
          </span>
          <span className="hero__title-line">
            <span>встановлюємо.</span>
          </span>
        </h1>
        <p className="hero__lead hero__fade">
          Кухні, шафи та меблі для всієї квартири за вашими розмірами — від заміру до монтажу, з точністю до міліметра.
        </p>
        <div className="hero__cta hero__fade">
          <Link href="/calculator/" className="btn btn--lime">
            Розрахувати вартість <span className="btn__arrow" aria-hidden="true" />
          </Link>
          <Link href="/projects/" className="btn btn--line">
            Дивитися проєкти
          </Link>
        </div>
        <ul className="hero__cats hero__fade" aria-label="Розділи каталогу">
          {GROUPS.map((g, i) => (
            <li key={g.slug}>
              <Link href={`/catalog/${g.slug}/`}>
                <span className="mono">0{i + 1}</span>
                {g.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      <div className="hero__stage">
        <div className="dim dim--x" aria-hidden="true">
          <span className="dim__line" />
          <span className="dim__label mono">
            <b data-count={DIM_X}>{fmt(DIM_X)}</b> мм
          </span>
        </div>
        <div className="dim dim--y" aria-hidden="true">
          <span className="dim__line" />
          <span className="dim__label mono">
            <b data-count={DIM_Y}>{fmt(DIM_Y)}</b> мм
          </span>
        </div>

        <div className="hero__frame" ref={frame}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            ref={img}
            className="hero__img"
            src={p.l}
            srcSet={`${p.s} 1000w, ${p.l} ${p.w}w`}
            sizes="(max-width: 899px) 100vw, 60vw"
            width={p.w}
            height={p.h}
            alt="Кухня з чорним островом і стіною з дубового шпону"
            fetchPriority="high"
          />
          <div className="hero__doors" aria-hidden="true">
            {Array.from({ length: DOORS }, (_, i) => (
              <span className="hero__door" key={i} />
            ))}
          </div>
          <svg
            ref={svg}
            className="hero__lines"
            viewBox={`0 0 ${W} ${H}`}
            preserveAspectRatio="xMidYMid slice"
            aria-hidden="true"
          >
            {drawing.lines.map(([x1, y1, x2, y2], i) => (
              <path key={i} data-s="" d={`M${x1} ${y1}L${x2} ${y2}`} pathLength={1} />
            ))}
            {drawing.circles.map(([cx, cy, r], i) => (
              <circle key={`c${i}`} data-s="" cx={cx} cy={cy} r={r} pathLength={1} />
            ))}
          </svg>
          <span className="hero__tick hero__tick--tl" aria-hidden="true" />
          <span className="hero__tick hero__tick--br" aria-hidden="true" />

          <div className="hero__stamp">
            <dl>
              <div className="hero__stamp-wide">
                <dt>Проєкт</dt>
                <dd>Кухня з чорним островом</dd>
              </div>
              <div className="hero__stamp-mat">
                <dt>Матеріали</dt>
                <dd>Шпон дуба · МДФ графіт</dd>
              </div>
              <div>
                <dt>Аркуш</dt>
                <dd>01</dd>
              </div>
              <div>
                <dt>М</dt>
                <dd>1:25</dd>
              </div>
            </dl>
            <button
              type="button"
              className="hero__toggle"
              aria-pressed={lines}
              disabled={!done}
              onClick={() => setLines((v) => !v)}
            >
              <span className="hero__toggle-box" aria-hidden="true" />
              Креслення
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
