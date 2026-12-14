import Link from "next/link";
import { GROUPS, MATERIAL_NAV, SITE } from "@/data/site";
import { Mark } from "./Logo";

const COMPANY = [
  { label: "Наші проєкти", href: "/projects/" },
  { label: "Ціни", href: "/prices/" },
  { label: "Калькулятор вартості", href: "/calculator/" },
  { label: "Про компанію", href: "/about/" },
  { label: "Контакти", href: "/contacts/" },
  { label: "Обране", href: "/favorites/" },
];

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__lead">
            <p className="footer__claim">
              Меблі, що починаються
              <br />з вашого простору.
            </p>
            <Link href="/contacts/#form" className="btn btn--lime">
              Записатися на замір
            </Link>
          </div>
          <div className="footer__cols">
            <div>
              <h2 className="footer__h">Каталог</h2>
              <ul>
                {GROUPS.map((g) => (
                  <li key={g.slug}>
                    <Link href={`/catalog/${g.slug}/`}>{g.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="footer__h">Матеріали</h2>
              <ul>
                {MATERIAL_NAV.filter((_, i) => i % 2 === 0).map((m) => (
                  <li key={m.slug}>
                    <Link href={`/materials/${m.slug}/`}>{m.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="footer__h">Компанія</h2>
              <ul>
                {COMPANY.map((c) => (
                  <li key={c.href}>
                    <Link href={c.href}>{c.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="footer__contacts">
              <h2 className="footer__h">Шоурум</h2>
              <address>
                {SITE.address}, {SITE.city}
                <br />
                <a href={SITE.phoneHref}>{SITE.phone}</a>
                <br />
                <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
              </address>
              <ul className="footer__hours">
                {SITE.hours.map((h) => (
                  <li key={h.days}>
                    <span>{h.days}</span> {h.time}
                  </li>
                ))}
              </ul>
              <ul className="footer__social">
                {SITE.socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="footer__brand" aria-hidden="true">
          <div className="footer__dim">
            <span className="mono">LIGNAVEO</span>
            <span className="footer__dim-line" />
            <span className="mono">Custom Furniture · Kyiv</span>
          </div>
          <div className="footer__word">
            <Mark />
            <span>LIGNAVEO</span>
          </div>
        </div>

        <div className="footer__bottom">
          <p>© 2026 LIGNAVEO</p>
          <p className="footer__demo">
            Демонстраційний проєкт для портфоліо веб-розробника: компанія, адреса, контакти, ціни й проєкти вигадані, заявки
            нікуди не надсилаються. Фото — Unsplash.
          </p>
        </div>
      </div>
    </footer>
  );
}
