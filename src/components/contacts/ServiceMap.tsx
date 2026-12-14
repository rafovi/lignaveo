import { SITE } from "@/data/site";

/**
 * Кольорова карта Google (звичайне вбудовування, без ключів і платних API): масштаб кнопками й жестами,
 * поверх — картка шоуруму з маршрутом і зоною обслуговування.
 */
export function ServiceMap() {
  const { lat, lng } = SITE.coords;
  const src = `https://maps.google.com/maps?q=${lat},${lng}&hl=uk&z=15&output=embed`;
  const route = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;
  return (
    <div className="smap">
      <div className="smap__frame">
        <iframe src={src} title="Карта: шоурум LIGNAVEO у Києві (демо-адреса)" loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
      </div>
      <aside className="smap__card" aria-label="Шоурум LIGNAVEO">
        <span className="mono smap__eyebrow">Шоурум і цех · демо</span>
        <p className="smap__addr">
          {SITE.city}, {SITE.address}
        </p>
        <ul className="smap__zones">
          <li>
            <span className="smap__key smap__key--city" aria-hidden="true" />
            <span>
              <strong>Київ</strong> — доставка й монтаж у розрахунку
            </span>
          </li>
          <li>
            <span className="smap__key smap__key--region" aria-hidden="true" />
            <span>
              <strong>До 30 км</strong> — безкоштовний замір при договорі
            </span>
          </li>
        </ul>
        <div className="smap__btns">
          <a href={route} target="_blank" rel="noopener noreferrer" className="btn btn--dark btn--sm">
            Прокласти маршрут <span className="btn__arrow" aria-hidden="true" />
          </a>
          <a href={SITE.phoneHref} className="link-line">
            {SITE.phone}
          </a>
        </div>
      </aside>
    </div>
  );
}
