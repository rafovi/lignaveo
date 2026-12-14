import Link from "next/link";
import { formatUAH, productHref, STYLES, subOf, type Product } from "@/data/catalog";
import { Photo } from "@/components/Photo";
import { FavButton } from "@/components/ui/FavButton";

/** Картка виробу: фото, підкатегорія й стиль, назва, опис, ціна «від» — ціна й кнопка завжди внизу, ряд рівний. */
export function ProductCard({ p, sizes = "(max-width: 639px) 100vw, (max-width: 1099px) 50vw, 33vw" }: { p: Product; sizes?: string }) {
  return (
    <article className="pcard">
      <Link href={productHref(p)} className="pcard__link">
        <Photo name={p.photo} alt={p.title} sizes={sizes} className="pcard__photo" />
        <span className="pcard__meta mono">
          <span>{subOf(p.group, p.sub)?.label}</span>
          <span>{STYLES.find((s) => s.id === p.style)?.label}</span>
        </span>
        <h3 className="pcard__title t-3">{p.title}</h3>
        <p className="pcard__lead">{p.lead}</p>
        <span className="pcard__price">
          <span className="mono">від</span> {formatUAH(p.price)}
          {p.per && <span className="pcard__per"> · {formatUAH(p.per.price)}/{p.per.unit}</span>}
        </span>
      </Link>
      <div className="pcard__fav">
        <FavButton id={`prod:${p.slug}`} title={p.title} />
      </div>
    </article>
  );
}
