import Link from "next/link";
import { notFound } from "next/navigation";
import { PROJECTS, PROJECT_TYPES, projectBySlug } from "@/data/projects";
import { Crumbs } from "@/components/ui/Crumbs";
import { Photo } from "@/components/Photo";
import { Words } from "@/components/Reveal";
import { SecHead } from "@/components/home/Sections";
import { Gallery } from "@/components/ui/Gallery";
import { FavButton } from "@/components/ui/FavButton";
import { NextLink } from "@/components/ui/NextLink";
import { Hotspots } from "@/components/projects/Hotspots";
import { SketchSlider } from "@/components/projects/SketchSlider";
import { Cta } from "@/components/home/Cta";
import { pageMeta } from "@/lib/seo";
import { photo } from "@/lib/asset";

export const dynamicParams = false;
export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Params) {
  const { slug } = await params;
  const p = projectBySlug(slug)!;
  return pageMeta({ title: p.title, description: `${p.lead} ${p.place}, ${p.year}.`, path: `/projects/${p.slug}/`, image: photo(p.cover).l });
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const p = projectBySlug(slug);
  if (!p) notFound();
  const idx = PROJECTS.indexOf(p);
  const next = PROJECTS[(idx + 1) % PROJECTS.length];
  const facts: [string, string][] = [
    ["Об'єкт", p.place],
    ["Тип", PROJECT_TYPES.find((t) => t.id === p.type)?.label ?? ""],
    ["Рік", String(p.year)],
    ["Площа", p.area],
    ["Термін", p.term],
    ["Бюджет", `${p.budget} (демо)`],
  ];

  return (
    <>
      <section className="pjtop">
        <div className="wrap">
          <Crumbs items={[{ label: "Наші проєкти", href: "/projects/" }, { label: p.title }]} />
          <div className="pjtop__head">
            <span className="eyebrow">
              Проєкт {String(idx + 1).padStart(2, "0")} / {PROJECTS.length}
            </span>
            <Words as="h1" className="t-display pjtop__title" text={p.title} />
            <div className="pjtop__lead" data-reveal="up">
              <p className="lead">{p.lead}</p>
              <FavButton id={`proj:${p.slug}`} title={p.title} variant="wide" />
            </div>
          </div>
        </div>
        <div className="wrap">
          <Photo name={p.cover} alt={p.title} hinge="left" priority className="pjtop__photo" sizes="100vw" />
          <dl className="pjfacts" data-reveal="stagger">
            {facts.map(([k, v]) => (
              <div key={k}>
                <dt className="mono">{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="sec pjc" aria-labelledby="pjc-h">
        <div className="wrap pjc__grid">
          <div>
            <SecHead n="01" label="Концепція" title="Ідея проєкту" />
            <span id="pjc-h" className="sr-only">Концепція</span>
          </div>
          <div className="pjc__text" data-reveal="up">
            <p className="pjc__concept">{p.concept}</p>
            <div className="pjc__cols">
              <div>
                <p className="mono pjc__h">Задача</p>
                <p>{p.task}</p>
              </div>
              <div>
                <p className="mono pjc__h">Рішення</p>
                <ul className="pjc__list">
                  {p.solution.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec grid-paper" aria-labelledby="hs-h">
        <div className="wrap">
          <SecHead n="02" label="Деталі" title="Що варто роздивитися" />
          <span id="hs-h" className="sr-only">Деталі на фото</span>
          <Hotspots name={p.cover} alt={p.title} spots={p.hotspots} />
        </div>
      </section>

      <section className="sec pjm" aria-labelledby="pjm-h">
        <div className="wrap pjm__grid">
          <div>
            <SecHead n="03" label="Матеріали" title="З чого зроблено" />
            <span id="pjm-h" className="sr-only">Матеріали і характеристики</span>
            <ul className="pjm__mats" data-reveal="stagger">
              {p.materials.map((m) => (
                <li key={m.label}>
                  <Link href={`/materials/${m.key}/`} className="pjm__mat">
                    <span>{m.label}</span>
                    <span className="btn__arrow" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <table className="spec" data-reveal="up">
            <caption className="mono">Характеристики</caption>
            <tbody>
              {p.specs.map(([k, v]) => (
                <tr key={k}>
                  <th scope="row">{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sec" aria-labelledby="sk-h">
        <div className="wrap">
          <SecHead n="04" label="Ескіз і результат" title="Від задуму до інтер'єру" />
          <span id="sk-h" className="sr-only">Ескіз і результат</span>
          <SketchSlider name={p.photos[p.photos.length - 1] ?? p.cover} alt={p.title} />
        </div>
      </section>

      {p.photos.length > 0 && (
        <section className="sec pjg" aria-labelledby="pjg-h">
          <div className="wrap">
            <SecHead n="05" label="Галерея" title="Більше кадрів" />
            <span id="pjg-h" className="sr-only">Галерея проєкту</span>
            <div className="pjg__gal">
              <Gallery names={p.photos} alt={p.title} />
            </div>
          </div>
        </section>
      )}

      <Cta id="zaiavka" n="—" title="Обговоримо ваш простір?" />
      <NextLink href={`/projects/${next.slug}/`} label="Наступний проєкт" title={next.title} />
    </>
  );
}
