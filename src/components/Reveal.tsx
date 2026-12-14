"use client";

import { Fragment, useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Поява елементів при прокрутці: усім [data-reveal] додається клас .is-in, коли вони потрапляють на екран.
 * Самі анімації — на CSS-переходах (transform/opacity), тож прокрутка лишається легкою.
 * Лінія спрацювання ~96% висоти екрана, щоб кнопки першого екрана на низьких ноутбуках не чекали прокрутки.
 */
export function Reveals() {
  const pathname = usePathname();

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const show = (el: HTMLElement) => {
      el.classList.add("is-in");
      io.unobserve(el);
      // «дверцята» над фото прибираємо після відкриття — менше шарів під час прокрутки
      const door = el.querySelector<HTMLElement>(".hinge__door");
      if (door) door.addEventListener("transitionend", () => el.classList.add("is-open"), { once: true });
    };
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) show(e.target as HTMLElement);
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0 },
    );
    // Різкий стрибок (якір, End, відновлення позиції) може «перескочити» блок: IntersectionObserver його не помітить.
    // Коли прокрутка зупинилась — показуємо все, що вже вище екрана.
    let t = 0;
    const settle = () => {
      clearTimeout(t);
      t = window.setTimeout(() => {
        document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.height && r.bottom < 0) {
            show(el);
            el.classList.add("is-open");
          }
        });
      }, 160);
    };
    window.addEventListener("scroll", settle, { passive: true });

    const scan = () => {
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in)").forEach((el) => {
        if (reduce) {
          el.classList.add("is-in", "is-open");
          return;
        }
        io.observe(el);
      });
    };
    // фото в «дверцятах» розпаковуємо заздалегідь, щоб відкриття не смикалось
    const decode = () =>
      document.querySelectorAll<HTMLImageElement>(".hinge img").forEach((img) => {
        if (img.complete) img.decode?.().catch(() => undefined);
      });

    scan();
    decode();
    // нові елементи (фільтри, вкладки) — підхоплюємо автоматично
    const mo = new MutationObserver(() => scan());
    mo.observe(document.getElementById("main") ?? document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      clearTimeout(t);
      window.removeEventListener("scroll", settle);
    };
  }, [pathname]);

  return null;
}

/** Заголовок, що з'являється по словах (маска на кожне слово). */
export function Words({ text, as: Tag = "span", className, delay = 0 }: { text: string; as?: "span" | "h1" | "h2" | "h3" | "p"; className?: string; delay?: number }) {
  const words = text.split(" ");
  return (
    <Tag className={`words${className ? " " + className : ""}`} data-reveal="" aria-label={text}>
      {words.map((w, i) => (
        <Fragment key={i}>
          <span className="words__w" aria-hidden="true">
            <span style={{ transitionDelay: `${delay + i * 0.045}s` }}>{w}</span>
          </span>
          {i < words.length - 1 ? " " : ""}
        </Fragment>
      ))}
    </Tag>
  );
}
