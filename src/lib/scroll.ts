import type Lenis from "lenis";

let instance: Lenis | null = null;

export const setLenis = (l: Lenis | null) => {
  instance = l;
};
export const getLenis = () => instance;

/** Плавная прокрутка до элемента / позиции с учётом шапки. */
export function scrollToTarget(target: string | number | HTMLElement, immediate = false) {
  const header = 88;
  if (instance) {
    instance.scrollTo(target, { offset: typeof target === "number" ? 0 : -header, immediate, duration: 1.4 });
    return;
  }
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior: immediate ? "auto" : "smooth" });
    return;
  }
  const el = typeof target === "string" ? document.querySelector(target) : target;
  if (el) {
    const top = el.getBoundingClientRect().top + window.scrollY - header;
    window.scrollTo({ top, behavior: immediate ? "auto" : "smooth" });
  }
}

/** Блокировка прокрутки под меню и окнами (с учётом вложенных вызовов). */
let locks = 0;
export function lockScroll(on: boolean) {
  locks = Math.max(0, locks + (on ? 1 : -1));
  const locked = locks > 0;
  if (instance) {
    if (locked) instance.stop();
    else instance.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}
