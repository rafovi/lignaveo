import { PageHead } from "@/components/PageHead";
import { Crumbs } from "@/components/ui/Crumbs";
import { Photo } from "@/components/Photo";
import { Words } from "@/components/Reveal";
import { SecHead } from "@/components/home/Sections";
import { Stages } from "@/components/home/Stages";
import { Cta } from "@/components/home/Cta";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Про компанію",
  description: "LIGNAVEO — проєктування і виробництво меблів на замовлення в Києві: підхід, власний цех, гарантія і сервіс. Демонстраційний проєкт.",
  path: "/about/",
});

const PRINCIPLES = [
  { t: "Креслення до кожної деталі", d: "Кожен фасад, полиця й отвір під розетку є на кресленні до запуску у виробництво. Так меблі стають на місце з першого разу." },
  { t: "Матеріали без компромісів", d: "Плити класу E0,5–E1, крайка на поліуретановому клеї, фурнітура з ресурсом у десятки тисяч циклів." },
  { t: "Одна відповідальна людина", d: "Ваш проєкт веде менеджер від заміру до монтажу: не потрібно пояснювати задачу кожному заново." },
  { t: "Чесна ціна", d: "Показуємо розрахунок по позиціях і фіксуємо суму в договорі. Якщо щось можна зробити дешевше без втрати якості — пропонуємо." },
];

const DO = ["Кухні, шафи, гардеробні й меблі для всієї квартири", "Меблі для офісів, кав'ярень і шоурумів", "Виготовлення за кресленнями дизайнерів", "Сервіс і регулювання після монтажу"];
const DONT = ["Не продаємо готові меблі зі складу", "Не міняємо ціну після підписання договору", "Не ставимо фурнітуру без доводчиків", "Не беремо проєкти, які не встигаємо якісно зробити в строк"];

export default function Page() {
  return (
    <>
      <PageHead
        eyebrow="Про компанію"
        title={"Меблі, що починаються з\u00a0креслення"}
        lead="LIGNAVEO — студія проєктування і цех у Києві. Ми робимо кухні, шафи й меблі для всієї квартири за розмірами конкретного простору."
        crumbs={<Crumbs items={[{ label: "Про компанію" }]} />}
      />
      <section className="sec abt" aria-labelledby="abt-h">
        <div className="wrap abt__grid">
          <div className="abt__text">
            <span id="abt-h" className="sr-only">Хто ми</span>
            <Words as="p" className="abt__big" text="Ми не підганяємо інтер'єр під стандартні модулі. Спершу — замір і креслення, потім матеріали, і лише тоді — виробництво." />
            <p className="lead" data-reveal="up">
              Проєктувальники і столяри працюють поруч: креслення перевіряють ті, хто потім збиратиме меблі. Тому в наших проєктах немає «зазорів на всяк випадок» і фасадів, що не сходяться.
            </p>
          </div>
          <div className="abt__photos">
            <Photo name="d-sketch" alt="Ескіз меблів олівцем на кресленні" hinge="left" className="abt__p1" sizes="(max-width: 899px) 70vw, 30vw" />
            <Photo name="d-samples" alt="Зразки матеріалів на столі проєктувальника" hinge="right" className="abt__p2" sizes="(max-width: 899px) 50vw, 22vw" />
          </div>
        </div>
      </section>
      <section className="sec plus grid-paper" aria-labelledby="pr-h">
        <div className="wrap">
          <SecHead n="01" label="Принципи" title="На чому тримається робота" />
          <span id="pr-h" className="sr-only">Принципи</span>
          <ol className="plus__list plus__list--4" data-reveal="stagger">
            {PRINCIPLES.map((p, i) => (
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
      <section className="sec" aria-labelledby="ws-h">
        <div className="wrap">
          <SecHead n="02" label="Цех" title="Де народжуються меблі" lead="Розкрій, крайкування, фарбування і збирання — в одному приміщенні з шоурумом. Перед доставкою кожен виріб збираємо повністю." />
          <span id="ws-h" className="sr-only">Виробництво</span>
          <div className="ws">
            <Photo name="f-workshop" alt="Цех з корпусами меблів" hinge="left" className="ws__a" sizes="(max-width: 767px) 100vw, 50vw" />
            <Photo name="f-spray" alt="Фарбування фасадів у камері" hinge="right" className="ws__b" sizes="(max-width: 767px) 50vw, 25vw" />
            <Photo name="f-clamp" alt="Склеювання деталей у струбцинах" hinge="left" className="ws__c" sizes="(max-width: 767px) 50vw, 25vw" />
            <Photo name="f-measure" alt="Розмітка деталі рулеткою" hinge="right" className="ws__d" sizes="(max-width: 767px) 50vw, 25vw" />
            <Photo name="f-tools" alt="Інструменти столяра" hinge="left" className="ws__e" sizes="(max-width: 767px) 50vw, 25vw" />
          </div>
        </div>
      </section>
      <section className="sec grid-paper" aria-labelledby="dd-h">
        <div className="wrap">
          <SecHead n="03" label="Чесно" title="Що ми робимо — і чого ні" />
          <span id="dd-h" className="sr-only">Що ми робимо і чого ні</span>
          <div className="mpc__grid mpc__grid--2" data-reveal="stagger">
            <div className="mpc__col">
              <p className="mono mpc__h">Робимо</p>
              <ul>
                {DO.map((x) => (
                  <li key={x} className="mpc__pro">{x}</li>
                ))}
              </ul>
            </div>
            <div className="mpc__col">
              <p className="mono mpc__h">Не робимо</p>
              <ul>
                {DONT.map((x) => (
                  <li key={x} className="mpc__con">{x}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
      <Stages n="04" />
      <Cta n="—" />
    </>
  );
}
