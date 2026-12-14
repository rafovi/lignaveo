import Link from "next/link";
import { GROUPS } from "@/data/site";
import { productsIn } from "@/data/catalog";
import { Photo } from "@/components/Photo";
import { Words } from "@/components/Reveal";

/** Шапка розділу: номер аркуша, підпис, заголовок по словах, посилання. */
export function SecHead({
  n, label, title, lead, link, dark,
}: {
  n: string; label: string; title: string; lead?: string; link?: { href: string; label: string }; dark?: boolean;
}) {
  return (
    <header className={`sec-head${dark ? " sec-head--dark" : ""}`}>
      <div className="sec-head__meta mono" data-reveal="fade">
        <span>{n}</span>
        <span className="sec-head__rule" data-reveal="dim" />
        <span>{label}</span>
      </div>
      <Words as="h2" className="t-2 sec-head__title" text={title} />
      {(lead || link) && (
        <div className="sec-head__side" data-reveal="up">
          {lead && <p className="lead">{lead}</p>}
          {link && (
            <Link href={link.href} className={`btn ${dark ? "btn--line-light" : "btn--line"} btn--sm`}>
              {link.label} <span className="btn__arrow" aria-hidden="true" />
            </Link>
          )}
        </div>
      )}
    </header>
  );
}

const CAT_LAYOUT = ["cats__item--a", "cats__item--b", "cats__item--c", "cats__item--d"];

export function Categories() {
  return (
    <section className="sec cats" aria-labelledby="cats-h">
      <div className="wrap">
        <SecHead
          n="01"
          label="Каталог"
          title="Чотири напрями, одна точність"
          lead="Кожен виріб — під ваш простір. Каталог показує готові рішення, які ми адаптуємо до розмірів, матеріалів і бюджету."
          link={{ href: "/catalog/", label: "Весь каталог" }}
        />
        <span id="cats-h" className="sr-only">Категорії каталогу</span>
        <ul className="cats__grid">
          {GROUPS.map((g, i) => (
            <li key={g.slug} className={`cats__item ${CAT_LAYOUT[i]}`}>
              <Link href={`/catalog/${g.slug}/`} className="cats__link">
                <Photo name={`c-${g.slug}`} alt={g.label} hinge={i % 2 ? "right" : "left"} sizes="(max-width: 899px) 100vw, 60vw" className="cats__photo" />
                <span className="cats__body">
                  <span className="cats__top mono">
                    <span>0{i + 1}</span>
                    <span>{productsIn(g.slug).length} рішень</span>
                  </span>
                  <span className="t-3 cats__title">{g.label}</span>
                  <span className="cats__lead">{g.lead}</span>
                  <span className="cats__subs">
                    {g.subs.slice(0, 5).map((s) => (
                      <span key={s.slug}>{s.label}</span>
                    ))}
                  </span>
                  <span className="cats__go" aria-hidden="true">
                    <span className="btn__arrow" />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const PLUS = [
  { t: "Точність до міліметра", d: "Лазерний замір, креслення кожного фасаду і контрольне збирання в цеху перед доставкою." },
  { t: "Ціна фіксується в договорі", d: "Після 3D-проєкту кошторис не змінюється: жодних «непередбачених» доплат під час монтажу." },
  { t: "Власний цех у Києві", d: "Розкрій, крайкування, фарбування й збирання — під одним дахом, тож ми відповідаємо за кожен етап." },
  { t: "Матеріали можна потримати", d: "У шоурумі — зразки фасадів, стільниць і фурнітури. Обираєте не з екрана, а наживо." },
  { t: "3D-проєкт до оплати", d: "Бачите кухню чи шафу у своєму інтер'єрі ще до того, як вносите передоплату." },
  { t: "Гарантія 24 місяці", d: "На корпуси, фасади й фурнітуру. Регулювання фасадів у перший рік — безкоштовно." },
];

export function Advantages() {
  return (
    <section className="sec plus grid-paper" aria-labelledby="plus-h">
      <div className="wrap">
        <SecHead n="03" label="Підхід" title="Чому з нами спокійно" />
        <span id="plus-h" className="sr-only">Переваги</span>
        <ol className="plus__list" data-reveal="stagger">
          {PLUS.map((p, i) => (
            <li key={p.t} className="plus__item">
              <span className="plus__n mono">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-3">{p.t}</h3>
              <p className="muted">{p.d}</p>
              <span className="plus__corner" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
