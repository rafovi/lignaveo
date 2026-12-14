import Link from "next/link";

/** Великий перехід «Далі»: розмір шрифту рахується від довжини найдовшого слова, щоб не вилазити за екран на 320 px. */
export function NextLink({ href, label, title }: { href: string; label: string; title: string }) {
  const longest = Math.max(...title.split(" ").map((w) => w.length));
  // ~0.62em на літеру Tenor Sans; запас на поля
  const fs = `min(${(96 / (longest * 0.62)).toFixed(2)}vw, ${Math.min(140, Math.round(1500 / (longest * 0.62)) / 10)}rem, 9vw + 1rem)`;
  return (
    <Link href={href} className="nextl">
      <span className="wrap nextl__in">
        <span className="mono nextl__label">{label}</span>
        <span className="nextl__title" style={{ fontSize: `clamp(34px, ${fs}, 128px)` }}>
          {title}
        </span>
        <span className="nextl__go" aria-hidden="true">
          <span className="btn__arrow" />
        </span>
      </span>
    </Link>
  );
}
