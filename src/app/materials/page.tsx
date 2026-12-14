import Link from "next/link";
import { PageHead } from "@/components/PageHead";
import { Crumbs } from "@/components/ui/Crumbs";
import { Photo } from "@/components/Photo";
import { SecHead } from "@/components/home/Sections";
import { Compare } from "@/components/materials/Compare";
import { KIND_LABEL, MATERIALS } from "@/data/materials";
import { asset } from "@/lib/asset";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Матеріали та фурнітура",
  description: "ДСП, МДФ, шпон, масив, HPL, скло, метал, акриловий камінь і кварц, фасади, фурнітура, ручки й механізми: властивості, декори й ціни-орієнтири.",
  path: "/materials/",
});

const KINDS = ["base", "surface", "detail"] as const;
const KIND_LEAD = {
  base: "З чого зроблені корпуси й фасади: від практичного ДСП до живого дерева.",
  surface: "Стільниці, скло й метал — поверхні, яких торкаються щодня.",
  detail: "Те, що визначає зручність: фасади, фурнітура, ручки й механізми.",
};

export default function Page() {
  return (
    <>
      <PageHead
        eyebrow="Матеріали"
        title="Матеріали та фурнітура"
        lead="13 розділів про те, з чого ми робимо меблі. У кожному — властивості, декори для примірки на кресленні, догляд і ціна-орієнтир."
        crumbs={<Crumbs items={[{ label: "Матеріали" }]} />}
      />
      {KINDS.map((k, ki) => (
        <section key={k} className="sec mats" aria-labelledby={`mk-${k}`}>
          <div className="wrap">
            <SecHead n={`0${ki + 1}`} label={KIND_LABEL[k]} title={KIND_LABEL[k]} lead={KIND_LEAD[k]} />
            <span id={`mk-${k}`} className="sr-only">{KIND_LABEL[k]}</span>
            <ul className={`mats__grid mats__grid--${k}`}>
              {MATERIALS.filter((m) => m.kind === k).map((m, i) => (
                <li key={m.slug}>
                  <Link href={`/materials/${m.slug}/`} className="mcard">
                    <Photo name={m.photo} alt={m.label} hinge={i % 2 ? "right" : "left"} className="mcard__photo" sizes="(max-width: 599px) 100vw, 25vw" />
                    <span className="mcard__top mono">
                      <span>{m.short}</span>
                      <span>{m.price}</span>
                    </span>
                    <span className="t-3 mcard__title">{m.label}</span>
                    <span className="mcard__lead">{m.lead}</span>
                    <span className="mcard__decors" aria-hidden="true">
                      {m.decors.slice(0, 6).map((d) => (
                        <span key={d.label} style={{ backgroundColor: d.color, backgroundImage: d.tex ? `url(${asset(`/img/${d.tex}-s.webp`)})` : undefined }} />
                      ))}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ))}
      <section className="sec grid-paper cmp-sec" aria-labelledby="cmp-h">
        <div className="wrap">
          <SecHead n="04" label="Порівняння" title="Що обрати для своєї задачі" lead="Порівняйте основні матеріали за шкалою від 1 до 5 і відсортуйте за тим, що для вас важливіше." />
          <span id="cmp-h" className="sr-only">Порівняння матеріалів</span>
          <Compare />
        </div>
      </section>
    </>
  );
}
