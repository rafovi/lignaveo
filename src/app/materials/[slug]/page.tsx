import Link from "next/link";
import { notFound } from "next/navigation";
import { KIND_LABEL, MATERIALS, materialBySlug } from "@/data/materials";
import { PRODUCTS } from "@/data/catalog";
import { Crumbs } from "@/components/ui/Crumbs";
import { Photo } from "@/components/Photo";
import { Words } from "@/components/Reveal";
import { SecHead } from "@/components/home/Sections";
import { TryOn } from "@/components/materials/TryOn";
import { ProductCard } from "@/components/catalog/ProductCard";
import { NextLink } from "@/components/ui/NextLink";
import { pageMeta } from "@/lib/seo";
import { photo } from "@/lib/asset";

export const dynamicParams = false;
export function generateStaticParams() {
  return MATERIALS.map((m) => ({ slug: m.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const m = materialBySlug(slug)!;
  return pageMeta({ title: `${m.label} — матеріали для меблів`, description: `${m.lead} Властивості, декори, догляд, ціна ${m.price}.`, path: `/materials/${m.slug}/`, image: photo(m.photo).l });
}

const TRY = new Set(["furnitura", "mekhanizmy"]);

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const m = materialBySlug(slug);
  if (!m) notFound();
  const idx = MATERIALS.findIndex((x) => x.slug === m.slug);
  const next = MATERIALS[(idx + 1) % MATERIALS.length];
  const prods = PRODUCTS.filter((p) => p.materials.includes(m.slug as never)).slice(0, 4);

  return (
    <>
      <section className="mtop">
        <div className="wrap">
          <Crumbs items={[{ label: "Матеріали", href: "/materials/" }, { label: m.label }]} />
          <div className="mtop__grid">
            <div className="mtop__text">
              <span className="eyebrow">
                {KIND_LABEL[m.kind]} · {String(idx + 1).padStart(2, "0")} / {MATERIALS.length}
              </span>
              <Words as="h1" className="t-1" text={m.label} />
              <p className="lead" data-reveal="up">
                {m.lead}
              </p>
              <dl className="mtop__facts" data-reveal="stagger">
                <div>
                  <dt className="mono">Ціна-орієнтир</dt>
                  <dd>{m.price}</dd>
                </div>
                <div>
                  <dt className="mono">Де використовуємо</dt>
                  <dd>{m.where.join(" · ")}</dd>
                </div>
              </dl>
            </div>
            <Photo name={m.photo} alt={m.label} hinge="right" priority className="mtop__photo" sizes="(max-width: 899px) 100vw, 45vw" />
          </div>
        </div>
      </section>

      <section className="sec mabout" aria-labelledby="mabout-h">
        <div className="wrap mabout__grid">
          <div>
            <SecHead n="01" label="Про матеріал" title="Як він працює в меблях" />
            <span id="mabout-h" className="sr-only">Про матеріал</span>
            <div className="mabout__text" data-reveal="up">
              {m.text.map((t) => (
                <p key={t.slice(0, 20)}>{t}</p>
              ))}
            </div>
          </div>
          <div className="mprops" data-reveal="stagger">
            {m.props.map(([k, v]) => (
              <div key={k} className="mprops__row">
                <span className="mono">{k}</span>
                <span className="mprops__scale" role="img" aria-label={`${v} з 5`}>
                  <span style={{ "--v": v } as React.CSSProperties} />
                </span>
                <span className="mprops__v mono">{v}/5</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {!TRY.has(m.slug) && (
        <section className="sec grid-paper" aria-labelledby="try-h">
          <div className="wrap">
            <SecHead n="02" label="Примірка" title="Приміряйте декор" lead="Оберіть декор — креслення одразу покаже, як він виглядатиме на меблях." />
            <span id="try-h" className="sr-only">Примірка декорів</span>
            <TryOn m={m} />
          </div>
        </section>
      )}

      <section className="sec mpc" aria-labelledby="mpc-h">
        <div className="wrap">
          <SecHead n={TRY.has(m.slug) ? "02" : "03"} label="Плюси й мінуси" title="Чесно про матеріал" />
          <span id="mpc-h" className="sr-only">Переваги, недоліки, догляд</span>
          <div className="mpc__grid" data-reveal="stagger">
            <div className="mpc__col">
              <p className="mono mpc__h">Переваги</p>
              <ul>
                {m.pros.map((x) => (
                  <li key={x} className="mpc__pro">{x}</li>
                ))}
              </ul>
            </div>
            <div className="mpc__col">
              <p className="mono mpc__h">Обмеження</p>
              <ul>
                {m.cons.map((x) => (
                  <li key={x} className="mpc__con">{x}</li>
                ))}
              </ul>
            </div>
            <div className="mpc__col mpc__care">
              <p className="mono mpc__h">Догляд</p>
              <p>{m.care}</p>
            </div>
          </div>
        </div>
      </section>

      {prods.length > 0 && (
        <section className="sec" aria-labelledby="mprod-h">
          <div className="wrap">
            <SecHead n={TRY.has(m.slug) ? "03" : "04"} label="У каталозі" title={`Вироби з матеріалом «${m.label}»`} link={{ href: "/catalog/", label: "Весь каталог" }} />
            <span id="mprod-h" className="sr-only">Вироби з цим матеріалом</span>
            <ul className="pgrid pgrid--4">
              {prods.map((p, i) => (
                <li key={p.slug} style={{ "--i": i } as React.CSSProperties}>
                  <ProductCard p={p} sizes="(max-width: 599px) 100vw, 25vw" />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <nav className="mnav-all wrap" aria-label="Усі матеріали">
        {MATERIALS.map((x) => (
          <Link key={x.slug} href={`/materials/${x.slug}/`} className="chip" aria-current={x.slug === m.slug ? "page" : undefined}>
            {x.label}
          </Link>
        ))}
      </nav>
      <NextLink href={`/materials/${next.slug}/`} label="Наступний матеріал" title={next.label} />
    </>
  );
}
