"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { baseIndex, type SearchEntry } from "@/data/search";
import { lockScroll } from "@/lib/scroll";

const EVT = "lignaveo:search";
export const openSearch = () => window.dispatchEvent(new Event(EVT));

const norm = (s: string) => s.toLowerCase().replace(/[’'ʼ`]/g, "").replace(/ё/g, "е");
const SUGGEST = ["Кухня з островом", "Шафа-купе", "Шпон", "Кварц", "Гардеробна", "ТВ-зона"];

/** Повноекранний пошук по каталогу, матеріалах і розділах. */
export function Search({ extra = [] }: { extra?: SearchEntry[] }) {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const back = useRef<HTMLElement | null>(null);
  const pathname = usePathname();
  const index = useMemo(() => [...extra, ...baseIndex()], [extra]);

  const [seen, setSeen] = useState(pathname);
  if (seen !== pathname) {
    setSeen(pathname);
    setOpen(false);
  }

  useEffect(() => {
    const on = () => {
      back.current = document.activeElement as HTMLElement;
      setOpen(true);
    };
    window.addEventListener(EVT, on);
    return () => window.removeEventListener(EVT, on);
  }, []);

  useEffect(() => {
    if (!open) return;
    lockScroll(true);
    const t = window.setTimeout(() => input.current?.focus(), 60);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(t);
      lockScroll(false);
      document.removeEventListener("keydown", onKey);
      back.current?.focus?.({ preventScroll: true });
    };
  }, [open]);

  const words = norm(q.trim()).split(/\s+/).filter(Boolean);
  const results = words.length
    ? index
        .map((e) => {
          const hay = norm(`${e.title} ${e.kind} ${e.text ?? ""}`);
          const t = norm(e.title);
          if (!words.every((w) => hay.includes(w))) return null;
          const score = words.reduce((s, w) => s + (t.startsWith(w) ? 3 : t.includes(w) ? 2 : 1), 0);
          return { e, score };
        })
        .filter((x): x is { e: SearchEntry; score: number } => !!x)
        .sort((a, b) => b.score - a.score)
        .slice(0, 12)
        .map((x) => x.e)
    : [];

  return (
    <div className={`search${open ? " is-open" : ""}`} role="dialog" aria-modal="true" aria-label="Пошук по сайту" inert={!open}>
      <div className="search__shade" onClick={() => setOpen(false)} />
      <div className="search__panel">
        <div className="wrap">
          <div className="search__bar">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="M15.5 15.5 21 21" />
            </svg>
            <input
              ref={input}
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Кухня, шафа-купе, шпон…"
              aria-label="Що шукаємо"
              autoComplete="off"
            />
            <button type="button" className="search__close" onClick={() => setOpen(false)} aria-label="Закрити пошук">
              <span aria-hidden="true">Esc</span>
            </button>
          </div>
          {words.length === 0 ? (
            <div className="search__hint">
              <span className="mono">Часто шукають</span>
              <div className="search__chips">
                {SUGGEST.map((s) => (
                  <button key={s} type="button" className="chip" onClick={() => setQ(s)}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : results.length ? (
            <ul className="search__list" aria-live="polite">
              {results.map((r) => (
                <li key={r.href + r.title}>
                  <Link href={r.href} onClick={() => setOpen(false)}>
                    <span className="search__title">{r.title}</span>
                    <span className="mono">{r.kind}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="search__empty" aria-live="polite">
              Нічого не знайшли. Спробуйте інше слово або{" "}
              <Link href="/contacts/" onClick={() => setOpen(false)}>
                опишіть ідею менеджеру
              </Link>
              .
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
