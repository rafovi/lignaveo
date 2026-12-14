import photos from "@/data/photos.json";

export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const asset = (p: string) => `${BASE}${p}`;

type PhotoMeta = { size: string; id: string; alt?: string };
const META = photos as Record<string, PhotoMeta>;

/** Пути к двум размерам фото (720 / 1600 px) и его пропорции. */
export function photo(name: string) {
  const m = META[name];
  const [w, h] = m ? m.size.split("x").map(Number) : [1600, 1067];
  return {
    l: asset(`/img/${name}-l.webp`),
    s: asset(`/img/${name}-s.webp`),
    w,
    h,
    id: m?.id,
  };
}

export const hasPhoto = (name: string) => name in META;
