import { SITE } from "@/data/site";
import { LeadForm } from "@/components/forms/LeadForm";
import { Words } from "@/components/Reveal";

/** Фінальний блок: заявка на консультацію і контакти. */
export function Cta({ id = "zaiavka", title = "Розкажіть про свій простір", n = "09" }: { id?: string; title?: string; n?: string }) {
  return (
    <section className="sec cta" id={id} aria-labelledby={`${id}-h`}>
      <div className="wrap cta__grid">
        <div className="cta__intro">
          <div className="sec-head__meta mono" data-reveal="fade">
            <span>{n}</span>
            <span className="sec-head__rule" data-reveal="dim" />
            <span>Заявка</span>
          </div>
          <span id={`${id}-h`} className="sr-only">{title}</span>
          <Words as="h2" className="t-2" text={title} />
          <p className="cta__lead" data-reveal="up">
            Залиште контакти — менеджер передзвонить, уточнить задачу і запропонує час заміру. Консультація ні до чого не зобов&apos;язує.
          </p>
          <dl className="cta__contacts" data-reveal="stagger">
            <div>
              <dt className="mono">Телефон</dt>
              <dd><a href={SITE.phoneHref} className="link-line">{SITE.phone}</a></dd>
            </div>
            <div>
              <dt className="mono">Шоурум</dt>
              <dd>{SITE.city}, {SITE.address}</dd>
            </div>
            <div>
              <dt className="mono">Графік</dt>
              <dd>{SITE.hours.map((h) => `${h.days}: ${h.time}`).join(" · ")}</dd>
            </div>
          </dl>
        </div>
        <div className="cta__form" data-reveal="up">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
