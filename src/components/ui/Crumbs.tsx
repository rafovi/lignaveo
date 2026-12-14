import Link from "next/link";
import { SITE } from "@/data/site";

export type Crumb = { label: string; href?: string };

/** Хлібні крихти + розмітка BreadcrumbList для пошукових систем. */
export function Crumbs({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: "Головна", href: "/" }, ...items];
  const ld = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, ...(c.href ? { item: SITE.url + c.href } : {}) })),
  };
  return (
    <nav className="crumbs mono" aria-label="Навігаційний ланцюжок">
      <ol>
        {all.map((c, i) => (
          <li key={i}>
            {c.href && i < all.length - 1 ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </nav>
  );
}
