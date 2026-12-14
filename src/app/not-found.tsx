import Link from "next/link";

export default function NotFound() {
  return (
    <section className="phead grid-paper">
      <div className="wrap">
        <span className="eyebrow">Помилка 404</span>
        <h1 className="t-1">Такого креслення в нас немає</h1>
        <p className="lead">Сторінку перенесли або адреса містить помилку. Почніть із каталогу чи головної.</p>
        <div style={{ display: "flex", gap: 12, marginTop: 32, flexWrap: "wrap" }}>
          <Link href="/" className="btn btn--dark">На головну</Link>
          <Link href="/catalog/" className="btn btn--line">Каталог меблів</Link>
        </div>
      </div>
    </section>
  );
}
