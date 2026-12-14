"use client";

import { useSyncExternalStore } from "react";

/**
 * Обране: список адрес (тип:slug) у localStorage. Зберігається одразу при натисканні,
 * інші вкладки й компоненти отримують подію.
 */
const KEY = "lignaveo:fav";
const EVT = "lignaveo:fav";
const EMPTY: string[] = [];
let cache: string[] | null = null;

function read(): string[] {
  if (cache) return cache;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    cache = Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(list: string[]) {
  cache = list;
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* приватний режим — працюємо в пам'яті */
  }
  window.dispatchEvent(new Event(EVT));
}

function subscribe(cb: () => void) {
  const onStorage = (e: StorageEvent) => {
    if (e.key === KEY) {
      cache = null;
      cb();
    }
  };
  window.addEventListener(EVT, cb);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVT, cb);
    window.removeEventListener("storage", onStorage);
  };
}

export function useFavorites() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}

export function toggleFavorite(id: string) {
  const list = read();
  write(list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);
}

export function clearFavorites() {
  write([]);
}
