import { PageHead } from "@/components/PageHead";
import { Crumbs } from "@/components/ui/Crumbs";
import { Calculator } from "@/components/calc/Calculator";
import { SecHead } from "@/components/home/Sections";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Калькулятор вартості меблів",
  description: "Попередній розрахунок вартості кухні, шафи, гардеробної, меблів для ванної та ТВ-зони в гривнях: діапазон, розбивка, термін. Демо.",
  path: "/calculator/",
});

const HOW = [
  { t: "Ставка за метр", d: "Для кожного типу меблів — базова ставка за погонний метр або метр ширини: корпус, фасади, фурнітура." },
  { t: "Коефіцієнти", d: "Планування, матеріал фасадів і рівень фурнітури множать ставку: шпон дорожчий за ДСП, кутова кухня — за пряму." },
  { t: "Окремі позиції", d: "Стільниця рахується за метр, опції — фіксовано або за метр, монтаж — 8% від суми." },
  { t: "Діапазон", d: "Результат — від −10% до +12%: стіни, ніші й комунікації впливають на ціну, і це видно лише на замірі." },
];

export default function Page() {
  return (
    <>
      <PageHead
        eyebrow="Калькулятор"
        title="Калькулятор вартості"
        lead="Оберіть тип меблів і параметри — сума, розбивка й термін перераховуються одразу. Це попередній орієнтир: точну ціну фіксуємо після заміру."
        crumbs={<Crumbs items={[{ label: "Калькулятор вартості" }]} />}
      />
      <section className="wrap calc-page">
        <Calculator />
      </section>
      <section className="sec grid-paper" aria-labelledby="how-h">
        <div className="wrap">
          <SecHead n="01" label="Як рахуємо" title="Що стоїть за цифрою" />
          <span id="how-h" className="sr-only">Як рахує калькулятор</span>
          <ol className="plus__list plus__list--4" data-reveal="stagger">
            {HOW.map((h, i) => (
              <li key={h.t} className="plus__item">
                <span className="plus__n mono">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="t-3">{h.t}</h3>
                <p className="muted">{h.d}</p>
                <span className="plus__corner" aria-hidden="true" />
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
