"use client";

import { useEffect, useRef } from "react";
import { Photo } from "@/components/Photo";
import { SecHead } from "./Sections";

/** Деталі шафи для «розібраного вигляду»: зсув у розібраному стані (dx, dy). Корпус 240 × 336 мм у масштабі. */
const PARTS: { id: string; d: string; dx: number; dy: number; cls?: string; handle?: string }[] = [
  { id: "back", d: "M214 88h212v322H214z", dx: 0, dy: 0, cls: "xp__back" },
  { id: "top", d: "M200 74h240v14H200z", dx: 0, dy: -46 },
  { id: "sideL", d: "M200 88h14v322h-14z", dx: -40, dy: 0 },
  { id: "sideR", d: "M426 88h14v322h-14z", dx: 40, dy: 0 },
  { id: "mid", d: "M313 88h14v322h-14z", dx: 0, dy: 18 },
  { id: "sh1", d: "M214 168h99v9h-99z", dx: -16, dy: -12 },
  { id: "sh2", d: "M327 148h99v9h-99z", dx: 16, dy: -12 },
  { id: "rod", d: "M335 186h83v5h-83z", dx: 22, dy: 6, cls: "xp__metal" },
  { id: "drw", d: "M218 318h91v42h-91zM218 364h91v42h-91z", dx: -26, dy: 18 },
  { id: "base", d: "M200 410h240v14H200z", dx: 0, dy: 40 },
  { id: "doorL", d: "M202 90h117v318H202z", dx: -175, dy: 0, cls: "xp__door", handle: "M309 214h3v90h-3z" },
  { id: "doorR", d: "M321 90h117v318H321z", dx: 175, dy: 0, cls: "xp__door", handle: "M328 214h3v90h-3z" },
];

const LABELS = [
  { x: 320, y: 20, t: "Кришка · ДСП 18 мм" },
  { x: 85, y: 446, t: "Фасад · МДФ 19 мм" },
  { x: 555, y: 446, t: "Петлі з доводчиком" },
  { x: 320, y: 492, t: "Цоколь · полиці · шухляди" },
];

/**
 * Власне виробництво: фото цеху з паралаксом і «розібрана шафа» —
 * деталі збираються докупи, поки розділ прокручується (лише transform, без перерисовки).
 */
export function Production() {
  const root = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const svg = el.querySelector<SVGSVGElement>(".xp__svg");
    const pics = Array.from(el.querySelectorAll<HTMLElement>("[data-par]"));
    if (reduce) {
      svg?.style.setProperty("--k", "1");
      return;
    }
    let raf = 0;
    const upd = () => {
      raf = 0;
      const vh = window.innerHeight;
      if (svg) {
        const r = svg.getBoundingClientRect();
        // збирається, поки креслення йде від низу екрана до його середини
        const k = Math.min(1, Math.max(0, ((vh - r.top) / (vh * 0.5 + r.height * 0.5) - 0.12) / 0.88));
        svg.style.setProperty("--k", k.toFixed(3));
      }
      for (const p of pics) {
        const r = p.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) continue;
        const c = (r.top + r.height / 2 - vh / 2) / vh; // -1..1
        p.style.transform = `translate3d(0, ${(c * Number(p.dataset.par)).toFixed(1)}px, 0) scale(1.12)`;
      }
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(upd);
    };
    upd();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section ref={root} className="sec prod" aria-labelledby="prod-h">
      <div className="wrap">
        <SecHead
          n="07"
          label="Виробництво"
          title="Креслення стає річчю в нашому цеху"
          lead="Розкрій, крайкування, фарбування й контрольне збирання — під одним дахом із шоурумом. Перед доставкою кожну шафу й кухню збираємо повністю."
          link={{ href: "/about/", label: "Про компанію" }}
        />
        <span id="prod-h" className="sr-only">Виробництво</span>
        <div className="prod__grid">
          <figure className="prod__xp xp">
            <svg className="xp__svg" viewBox="0 0 640 540" role="img" aria-label="Шафа в розібраному вигляді: деталі збираються в готовий виріб">
              <defs>
                <pattern id="xp-grid" patternUnits="userSpaceOnUse" width="20" height="20">
                  <path d="M20 0H0V20" fill="none" stroke="rgba(26,27,25,.07)" />
                </pattern>
              </defs>
              <rect width="640" height="540" fill="url(#xp-grid)" />
              {PARTS.map((p) => (
                <g key={p.id} className={`xp__part ${p.cls ?? ""}`} style={{ "--dx": p.dx, "--dy": p.dy } as React.CSSProperties}>
                  <path d={p.d} />
                  {p.handle && <path d={p.handle} className="xp__handle" />}
                </g>
              ))}
              {LABELS.map((l) => (
                <text key={l.t} x={l.x} y={l.y} textAnchor="middle" className="xp__label">
                  {l.t}
                </text>
              ))}
              <g className="xp__dims">
                <line x1="200" y1="462" x2="440" y2="462" />
                <line x1="200" y1="456" x2="200" y2="468" />
                <line x1="440" y1="456" x2="440" y2="468" />
                <text x="320" y="454" textAnchor="middle">1 800 мм</text>
                <line x1="476" y1="74" x2="476" y2="424" />
                <line x1="470" y1="74" x2="482" y2="74" />
                <line x1="470" y1="424" x2="482" y2="424" />
                <text x="490" y="254" className="xp__dim-v">2 600 мм</text>
              </g>
            </svg>
            <figcaption className="mono">Шафа розпашна · креслення збирання</figcaption>
          </figure>
          <div className="prod__pics">
            <div className="prod__pic prod__pic--a">
              <div data-par="40" className="prod__par"><Photo name="f-saw" alt="Розкрій плити на форматно-розкрійному верстаті" sizes="(max-width: 899px) 60vw, 26vw" /></div>
            </div>
            <div className="prod__pic prod__pic--b">
              <div data-par="-30" className="prod__par"><Photo name="f-sanding" alt="Шліфування дерев'яної деталі" sizes="(max-width: 899px) 50vw, 20vw" /></div>
            </div>
            <div className="prod__pic prod__pic--c">
              <div data-par="50" className="prod__par"><Photo name="f-workshop" alt="Цех з готовими корпусами меблів" sizes="(max-width: 899px) 90vw, 30vw" /></div>
            </div>
            <ul className="prod__steps mono" data-reveal="stagger">
              <li><span>01</span>Розкрій до 0,1 мм</li>
              <li><span>02</span>Крайкування на ПУР-клей</li>
              <li><span>03</span>Фарбування в камері</li>
              <li><span>04</span>Контрольне збирання</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
