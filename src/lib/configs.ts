"use client";

import { useSyncExternalStore } from "react";
import type { Config } from "@/data/catalog";

/** Збережені конфігурації виробів (localStorage), зберігаються одразу при натисканні. */
export type SavedConfig = { id: string; slug: string; title: string; price: number; config: Config; at: number };

const KEY = "lignaveo:configs";
const EVT = "lignaveo:configs";
const EMPTY: SavedConfig[] = [];
let cache: SavedConfig[] | null = null;

function read(): SavedConfig[] {
  if (cache) return cache;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    cache = Array.isArray(v) ? v : [];
  } catch {
    cache = [];
  }
  return cache;
}

function write(list: SavedConfig[]) {
  cache = list;
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {
    /* приватний режим */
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

export const useConfigs = () => useSyncExternalStore(subscribe, read, () => EMPTY);

export function saveConfig(c: Omit<SavedConfig, "id" | "at">) {
  const item: SavedConfig = { ...c, id: Math.random().toString(36).slice(2, 9), at: Date.now() };
  write([item, ...read()].slice(0, 12));
  return item;
}

export function removeConfig(id: string) {
  write(read().filter((x) => x.id !== id));
}
