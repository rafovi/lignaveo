import { PageHead } from "@/components/PageHead";
import { Crumbs } from "@/components/ui/Crumbs";
import { SecHead } from "@/components/home/Sections";
import { ServiceMap } from "@/components/contacts/ServiceMap";
import { FormTabs } from "@/components/contacts/FormTabs";
import { SITE } from "@/data/site";
import { pageMeta } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Контакти",
  description: "Шоурум і виробництво LIGNAVEO у Києві: телефон, графік, зона обслуговування на карті, запис на замір і консультацію. Демо-контакти.",
  path: "/contacts/",
});

export default function Page() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    name: SITE.fullName,
    url: SITE.url,
    telephone: SITE.phone,
    address: { "@type": "PostalAddress", addressLocality: "Київ", streetAddress: SITE.address, addressCountry: "UA" },
    areaServed: "Київ і Київська область (до 30 км)",
  };
  return (
    <>
      <PageHead
        eyebrow="Контакти"
        title="Приходьте в шоурум"
        lead="Покажемо зразки фасадів, стільниць і фурнітури, обговоримо задачу й запишемо на замір. Контакти й адреса — демонстраційні."
        crumbs={<Crumbs items={[{ label: "Контакти" }]} />}
      />
      <section className="sec ccards-sec" aria-labelledby="cc-h">
        <div className="wrap">
          <span id="cc-h" className="sr-only">Контакти</span>
          <ul className="ccards" data-reveal="stagger">
            <li className="ccard">
              <span className="mono">Телефон</span>
              <a href={SITE.phoneHref} className="ccard__big link-line">{SITE.phone}</a>
              <span className="muted">Щодня з 9:00, у неділю — за записом</span>
            </li>
            <li className="ccard">
              <span className="mono">Пошта</span>
              <a href={`mailto:${SITE.email}`} className="ccard__big link-line">{SITE.email}</a>
              <span className="muted">Надсилайте плани й референси</span>
            </li>
            <li className="ccard">
              <span className="mono">Шоурум і цех</span>
              <span className="ccard__big">{SITE.city}, {SITE.address}</span>
              <span className="muted">{SITE.addressNote}</span>
            </li>
            <li className="ccard">
              <span className="mono">Графік</span>
              <ul className="ccard__hours">
                {SITE.hours.map((h) => (
                  <li key={h.days}>
                    <span>{h.days}</span>
                    <span>{h.time}</span>
                  </li>
                ))}
              </ul>
            </li>
            <li className="ccard">
              <span className="mono">Месенджери</span>
              <span className="ccard__soc">
                {SITE.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" className="chip">
                    {s.label}
                  </a>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </section>
      <section className="sec grid-paper" aria-labelledby="map-h">
        <div className="wrap">
          <SecHead n="01" label="Зона обслуговування" title="Де ми працюємо" lead="Київ — доставка й монтаж включені в розрахунок. До 30 км від міста — замір безкоштовний при укладанні договору, далі — за домовленістю." />
          <span id="map-h" className="sr-only">Карта</span>
          <ServiceMap />
        </div>
      </section>
      <section className="sec cta" id="form" aria-labelledby="form-h">
        <div className="wrap cta__grid">
          <div className="cta__intro">
            <span className="eyebrow">Заявка</span>
            <h2 className="t-2" id="form-h">
              Замір або консультація
            </h2>
            <p className="cta__lead">Оберіть зручну дату — інженер приїде з лазерним далекоміром і зразками. Або залиште питання, і менеджер передзвонить.</p>
          </div>
          <div className="cta__form">
            <FormTabs />
          </div>
        </div>
      </section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
    </>
  );
}
