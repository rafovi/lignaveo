import { Words } from "@/components/Reveal";

export function PageHead({ eyebrow, title, lead, crumbs, children }: { eyebrow: string; title: string; lead?: string; crumbs?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <section className="phead grid-paper">
      <div className="wrap">
        {crumbs}
        <span className="eyebrow">{eyebrow}</span>
        <Words as="h1" className="t-1" text={title} />
        {lead && (
          <p className="lead" data-reveal="up" style={{ "--d": "0.25s" } as React.CSSProperties}>
            {lead}
          </p>
        )}
        {children}
      </div>
    </section>
  );
}

export function Stub() {
  return (
    <div className="wrap stub">
      <p>Розділ наповнюється.</p>
    </div>
  );
}
