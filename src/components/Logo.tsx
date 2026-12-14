/**
 * Знак LIGNAVEO: фронтальний вигляд шафи — рама, дві дверцята різної ширини, ручка.
 * Пропорції 3:5 (золотий перетин), як у креслення.
 */
export function Mark({ className = "" }: { className?: string }) {
  return (
    <svg className={`mark ${className}`} viewBox="0 0 28 28" width="28" height="28" aria-hidden="true" focusable="false">
      <rect x="1.5" y="1.5" width="25" height="25" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <line x1="11" y1="1.5" x2="11" y2="26.5" stroke="currentColor" strokeWidth="1.5" />
      <line x1="14.5" y1="10" x2="14.5" y2="16" stroke="currentColor" strokeWidth="1.5" className="mark__handle" />
      <line x1="1.5" y1="21" x2="11" y2="21" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function Logo({ sub = true }: { sub?: boolean }) {
  return (
    <span className="logo">
      <Mark />
      <span className="logo__text">
        <span className="logo__name">LIGNAVEO</span>
        {sub && <span className="logo__sub">Custom Furniture</span>}
      </span>
    </span>
  );
}
