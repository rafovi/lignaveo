import Link from "next/link";
import { notFound } from "next/navigation";
import { PRODUCTS, formatUAH, productBySlug, similar, STYLES, subOf, groupOf, productHref } from "@/data/catalog";
import { MATERIAL_NAV, SITE } from "@/data/site";
import { Crumbs } from "@/components/ui/Crumbs";
import { Gallery } from "@/components/ui/Gallery";
import { FavButton } from "@/components/ui/FavButton";
import { Configurator } from "@/components/catalog/Configurator";
import { ProductCard } from "@/components/catalog/ProductCard";
import { SecHead } from "@/components/home/Sections";
import { LeadForm } from "@/components/forms/LeadForm";
import { pageMeta } from "@/lib/seo";
import { photo } from "@/lib/asset";

export const dynamicParams = false;
export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ group: p.group, slug: p.sub, product: p.slug }));
}

type Params = { params: Promise<{ group: string; slug: string; product: string }> };

export async function generateMetadata({ params }: Params) {
  const { product } = await params;
  const p = productBySlug(product)!;
  return pageMeta({ title: `${p.title} — ${subOf(p.group, p.sub)?.label}`, description: `${p.lead} Від ${formatUAH(p.price)}. Виготовлення за вашими розмірами, Київ.`, path: productHref(p), image: photo(p.photo).l });
}

const INTEREST: Record<string, string> = { kukhni: "kitchen", shafy: "wardrobe", kimnaty: "rooms", vyroby: "item" };

export default async function Page({ params }: Params) {
  const { group, slug, product } = await params;
  const p = productBySlug(product);
  if (!p || p.group !== group || p.sub !== slug) notFound();
  const g = groupOf(p.group)!;
  const s = subOf(p.group, p.sub)!;
  const mats = p.materials.map((k) => MATERIAL_NAV.find((m) => m.slug === k)!).filter(Boolean);
  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.title,
    description: p.lead,
    image: SITE.origin + photo(p.photo).l,
    brand: { "@type": "Brand", name: "LIGNAVEO" },
    offers: { "@type": "Offer", priceCurrency: "UAH", price: p.price, availability: "https://schema.org/MadeToOrder" },
  };

  return (
    <>
      <section className="ptop">
        <div className="wrap">
          <Crumbs items={[{ label: "Каталог", href: "/catalog/" }, { label: g.label, href: `/catalog/${g.slug}/` }, { label: s.label, href: `/catalog/${g.slug}/${s.slug}/` }, { label: p.title }]} />
          <div className="ptop__grid">
            <Gallery names={[p.photo, ...p.details]} alt={p.title} priority />
            <div className="ptop__info">
              <span className="eyebrow">{s.label}</span>
              <h1 className="t-1 ptop__title">{p.title}</h1>
              <p className="lead">{p.lead}</p>
              <div className="ptop__price">
                <span className="mono">Ціна за базовий розмір</span>
                <strong>від {formatUAH(p.price)}</strong>
                {p.per && <span className="muted">{formatUAH(p.per.price)} за {p.per.unit}</span>}
              </div>
              <div className="ptop__btns">
                <a href="#konstruktor" className="btn btn--dark">
                  Налаштувати <span className="btn__arrow" aria-hidden="true" />
                </a>
                <a href="#zamir" className="btn btn--lime">
                  Записатися на замір
                </a>
                <FavButton id={`prod:${p.slug}`} title={p.title} variant="wide" />
              </div>
              <dl className="ptop__facts">
                <div>
                  <dt className="mono">Базовий розмір</dt>
                  <dd>
                    {p.size.w} × {p.size.h} × {p.size.d} мм
                  </dd>
                </div>
                <div>
                  <dt className="mono">Термін</dt>
                  <dd>{p.term}</dd>
                </div>
                <div>
                  <dt className="mono">Стиль</dt>
                  <dd>{STYLES.find((x) => x.id === p.style)?.label}</dd>
                </div>
                <div>
                  <dt className="mono">Матеріали</dt>
                  <dd className="ptop__mats">
                    {mats.map((m) => (
                      <Link key={m.slug} href={`/materials/${m.slug}/`} className="link-line">
                        {m.label}
                      </Link>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="sec cfg-sec" id="konstruktor" aria-labelledby="cfg-h">
        <div className="wrap">
          <SecHead n="01" label="Конструктор" title="Під ваш простір і смак" lead="Змініть розміри, фасади, корпус і ручки — креслення й орієнтовна ціна оновлюються одразу. Збережіть варіант, щоб порівняти або показати менеджеру." />
          <span id="cfg-h" className="sr-only">Конструктор виробу</span>
          <Configurator p={p} />
        </div>
      </section>

      <section className="sec pspec" aria-labelledby="spec-h">
        <div className="wrap pspec__grid">
          <div>
            <SecHead n="02" label="Опис" title="Що всередині" />
            <span id="spec-h" className="sr-only">Опис і характеристики</span>
            <p className="pspec__text" data-reveal="up">{p.text}</p>
          </div>
          <div className="pspec__side" data-reveal="up">
            <table className="spec">
              <caption className="mono">Характеристики</caption>
              <tbody>
                {p.specs.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
                <tr>
                  <th scope="row">Термін виготовлення</th>
                  <td>{p.term}</td>
                </tr>
                <tr>
                  <th scope="row">Гарантія</th>
                  <td>24 місяці</td>
                </tr>
              </tbody>
            </table>
            <div className="pspec__opts">
              <p className="mono">Можна додати</p>
              <ul>
                {p.options.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="sec similar" aria-labelledby="sim-h">
        <div className="wrap">
          <SecHead n="03" label="Схожі" title="Вам також може підійти" link={{ href: `/catalog/${g.slug}/`, label: g.label }} />
          <span id="sim-h" className="sr-only">Схожі рішення</span>
          <ul className="pgrid pgrid--4">
            {similar(p).map((x, i) => (
              <li key={x.slug} style={{ "--i": i } as React.CSSProperties}>
                <ProductCard p={x} sizes="(max-width: 639px) 100vw, (max-width: 1099px) 50vw, 25vw" />
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec cta" id="zamir" aria-labelledby="zamir-h">
        <div className="wrap cta__grid">
          <div className="cta__intro">
            <span className="eyebrow">Замір</span>
            <h2 className="t-2" id="zamir-h">
              Запишіться на замір
            </h2>
            <p className="cta__lead">Інженер приїде з лазерним далекоміром, зніме розміри й підкаже, як адаптувати «{p.title}» під ваш простір. Безкоштовно при укладанні договору.</p>
          </div>
          <div className="cta__form">
            <LeadForm variant="measure" interest={INTEREST[p.group]} note={`Цікавить: ${p.title}`} />
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
