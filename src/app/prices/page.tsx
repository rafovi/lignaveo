import { PageHead } from "@/components/PageHead";
import { Crumbs } from "@/components/ui/Crumbs";
import { SecHead } from "@/components/home/Sections";
import { PriceTable } from "@/components/prices/PriceTable";
import { Faq } from "@/components/ui/Faq";
import { FAQ_HOME } from "@/data/faq";
import { CALC } from "@/data/calc";
import { formatUAH } from "@/data/catalog";
import { pageMeta } from "@/lib/seo";
import Link from "next/link";

export const metadata = pageMeta({
  title: "Ціни на меблі на замовлення",
  description: "Орієнтовні ціни LIGNAVEO: кухні, шафи, гардеробні, меблі для ванної й ТВ-зони за метр, стільниці, послуги, умови оплати. Демо.",
  path: "/prices/",
});

const TOPS = CALC[0].top!.options;
const SERVICES: [string, string][] = [
  ["Замір у межах Києва та до 30 км", "0 ₴ при договорі, інакше 600 ₴"],
  ["3D-проєкт і робочі креслення", "0 ₴ при договорі"],
  ["Доставка й монтаж", "8% від вартості меблів"],
  ["Підключення вбудованої техніки", "від 400 ₴ за прилад"],
  ["Демонтаж і вивіз старих меблів", "від 1 500 ₴"],
  ["Врізка мийки й варильної поверхні", "від 900 ₴"],
];
const FACTORS = [
  { t: "Матеріал фасадів", d: "Найбільше впливає на ціну: від ДСП до шпону й масиву різниця — до двох разів." },
  { t: "Фурнітура й механізми", d: "Повний виліт шухляд, підйомники, профіль без ручок додають 10–25%." },
  { t: "Складність конструкції", d: "Кути, острови, радіуси й ніші під стелю потребують більше роботи." },
  { t: "Стільниця", d: "Рахується окремо за метр: від HPL до кварцу — у п'ять разів дорожче." },
];

export default function Page() {
  return (
    <>
      <PageHead
        eyebrow="Ціни"
        title="Ціни на меблі"
        lead="Орієнтовні ціни «від» — з тієї ж формули, що й калькулятор. Точну вартість фіксуємо в договорі після заміру і 3D-проєкту. Усі цифри — демонстраційні."
        crumbs={<Crumbs items={[{ label: "Ціни" }]} />}
      />
      <section className="sec" aria-labelledby="pt-h">
        <div className="wrap">
          <SecHead n="01" label="Меблі" title="Ціни за метр і за виріб" link={{ href: "/calculator/", label: "Калькулятор" }} />
          <span id="pt-h" className="sr-only">Ціни на меблі</span>
          <PriceTable />
        </div>
      </section>
      <section className="sec grid-paper" aria-labelledby="pt2-h">
        <div className="wrap prices2">
          <div>
            <SecHead n="02" label="Стільниці" title="Стільниці за метр" />
            <span id="pt2-h" className="sr-only">Стільниці і послуги</span>
            <table className="spec" data-reveal="up">
              <caption className="mono">За погонний метр, глибина 600 мм</caption>
              <tbody>
                {TOPS.map((t) => (
                  <tr key={t.id}>
                    <th scope="row">{t.label}</th>
                    <td>від {formatUAH(t.perUnit)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div>
            <SecHead n="03" label="Послуги" title="Що входить і що окремо" />
            <table className="spec" data-reveal="up">
              <caption className="mono">Послуги</caption>
              <tbody>
                {SERVICES.map(([k, v]) => (
                  <tr key={k}>
                    <th scope="row">{k}</th>
                    <td>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
      <section className="sec" aria-labelledby="pt3-h">
        <div className="wrap">
          <SecHead n="04" label="Від чого залежить" title="Чому ціна відрізняється" />
          <span id="pt3-h" className="sr-only">Від чого залежить ціна</span>
          <ol className="plus__list plus__list--4" data-reveal="stagger">
            {FACTORS.map((f, i) => (
              <li key={f.t} className="plus__item">
                <span className="plus__n mono">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-3">{f.t}</h3>
                <p className="muted">{f.d}</p>
                <span className="plus__corner" aria-hidden="true" />
              </li>
            ))}
          </ol>
          <div className="pay" data-reveal="up">
            <div className="pay__bar" aria-hidden="true">
              <span style={{ flex: 60 }}>60%</span>
              <span style={{ flex: 40 }}>40%</span>
            </div>
            <div className="pay__text">
              <p className="mono">Оплата</p>
              <p>60% — при підписанні договору, 40% — перед монтажем, коли меблі зібрані в цеху. Ціна в договорі не змінюється.</p>
              <Link href="/contacts/#form" className="btn btn--dark btn--sm">
                Записатися на замір <span className="btn__arrow" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <section className="sec faq-sec" aria-labelledby="pfaq-h">
        <div className="wrap faq-sec__grid">
          <SecHead n="05" label="Питання" title="Про ціну й оплату" />
          <span id="pfaq-h" className="sr-only">Питання про ціни</span>
          <Faq items={FAQ_HOME.slice(0, 5)} />
        </div>
      </section>
    </>
  );
}
