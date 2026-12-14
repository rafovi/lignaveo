"use client";

import { toggleFavorite, useFavorites } from "@/lib/favorites";

/** Кнопка «В обране»: зберігається в localStorage одразу при натисканні. */
export function FavButton({ id, title, variant = "icon" }: { id: string; title: string; variant?: "icon" | "wide" }) {
  const fav = useFavorites();
  const on = fav.includes(id);
  const label = on ? `Прибрати «${title}» з обраного` : `Додати «${title}» в обране`;
  return (
    <button
      type="button"
      className={`fav fav--${variant}${on ? " is-on" : ""}`}
      aria-pressed={on}
      aria-label={variant === "icon" ? label : undefined}
      title={variant === "icon" ? label : undefined}
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggleFavorite(id);
      }}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <path d="M12 20s-7.5-4.6-7.5-10.1A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20Z" />
      </svg>
      {variant === "wide" && <span>{on ? "В обраному" : "В обране"}</span>}
    </button>
  );
}
