import type { ConfigKind } from "@/data/catalog";
import type { Finish } from "@/data/finishes";
import { asset } from "@/lib/asset";

export type Look = { facade: Finish; body: Finish; top?: Finish; handle: Finish };

const fmt = (n: number) => Math.round(n).toLocaleString("uk-UA").replace(/ |,/g, " ");

/** Заливка: текстура (pattern) або колір. */
const fill = (f: Finish, id: string) => (f.tex ? `url(#${id})` : f.color);
const gap = (f: Finish) => (f.dark ? "rgba(242,239,232,.28)" : "rgba(26,27,25,.35)");

function Patterns({ look, uid }: { look: Look; uid: string }) {
  const list: [string, Finish | undefined][] = [
    ["f", look.facade],
    ["b", look.body],
    ["t", look.top],
  ];
  return (
    <defs>
      {list.map(([k, f]) =>
        f?.tex ? (
          <pattern key={k} id={`${uid}-${k}`} patternUnits="userSpaceOnUse" width="260" height="260">
            <image href={asset(`/img/${f.tex}-s.webp`)} width="260" height="260" preserveAspectRatio="xMidYMid slice" />
          </pattern>
        ) : null,
      )}
      <pattern id={`${uid}-grid`} patternUnits="userSpaceOnUse" width="20" height="20">
        <path d="M20 0H0V20" fill="none" stroke="rgba(26,27,25,.07)" strokeWidth="1" />
      </pattern>
    </defs>
  );
}

/** Ручка на фасаді: x,y — точка кріплення, v — вертикальна. */
function Handle({ h, x, y, v, len = 26 }: { h: Finish; x: number; y: number; v?: boolean; len?: number }) {
  if (h.id === "gola") return null;
  return v ? (
    <rect x={x - 1.6} y={y - len / 2} width="3.2" height={len} rx="1.6" fill={h.color} />
  ) : (
    <rect x={x - len / 2} y={y - 1.6} width={len} height="3.2" rx="1.6" fill={h.color} />
  );
}

/** Ряд фасадів: n дверцят у прямокутнику. */
function Doors({
  x, y, w, h, n, look, uid, handle = "top", drawers = 0,
}: {
  x: number; y: number; w: number; h: number; n: number; look: Look; uid: string; handle?: "top" | "bottom" | "side"; drawers?: number;
}) {
  const dw = w / n;
  const g = gap(look.facade);
  const items = [];
  for (let i = 0; i < n; i++) {
    const dx = x + i * dw;
    if (i < drawers) {
      // стовпчик шухляд
      const parts = 3;
      const dh = h / parts;
      for (let j = 0; j < parts; j++) {
        items.push(<rect key={`d${i}${j}`} x={dx + 1} y={y + j * dh + 1} width={dw - 2} height={dh - 2} fill={fill(look.facade, `${uid}-f`)} stroke={g} strokeWidth="1" />);
        items.push(<Handle key={`hd${i}${j}`} h={look.handle} x={dx + dw / 2} y={y + j * dh + 12} />);
      }
      if (look.handle.id === "gola")
        for (let j = 0; j < parts; j++) items.push(<rect key={`gd${i}${j}`} x={dx + 1} y={y + j * dh + 1} width={dw - 2} height="4" fill="rgba(0,0,0,.45)" />);
      continue;
    }
    items.push(<rect key={`r${i}`} x={dx + 1} y={y + 1} width={dw - 2} height={h - 2} fill={fill(look.facade, `${uid}-f`)} stroke={g} strokeWidth="1" />);
    const right = i % 2 === 0;
    if (handle === "side") items.push(<Handle key={`h${i}`} h={look.handle} x={right ? dx + dw - 12 : dx + 12} y={y + h / 2} v len={Math.min(90, h * 0.32)} />);
    else items.push(<Handle key={`h${i}`} h={look.handle} x={right ? dx + dw - 14 : dx + 14} y={handle === "top" ? y + 16 : y + h - 16} v />);
  }
  if (look.handle.id === "gola") items.push(<rect key="gola" x={x} y={handle === "bottom" ? y + h - 5 : y} width={w} height="5" fill="rgba(0,0,0,.42)" />);
  return <g className="cfg__doors">{items}</g>;
}

/** Розмірні лінії */
function Dim({ x1, y1, x2, y2, label, vertical }: { x1: number; y1: number; x2: number; y2: number; label: string; vertical?: boolean }) {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  return (
    <g className="cfg__dim">
      <line x1={x1} y1={y1} x2={x2} y2={y2} />
      {vertical ? (
        <>
          <line x1={x1 - 6} y1={y1} x2={x1 + 6} y2={y1} />
          <line x1={x2 - 6} y1={y2} x2={x2 + 6} y2={y2} />
          <g transform={`translate(${mx} ${my}) rotate(-90)`}>
            <rect x="-34" y="-9" width="68" height="18" className="cfg__dim-bg" />
            <text textAnchor="middle" dy="4">{label}</text>
          </g>
        </>
      ) : (
        <>
          <line x1={x1} y1={y1 - 6} x2={x1} y2={y1 + 6} />
          <line x1={x2} y1={y2 - 6} x2={x2} y2={y2 + 6} />
          <rect x={mx - 40} y={my - 9} width="80" height="18" className="cfg__dim-bg" />
          <text x={mx} y={my + 4} textAnchor="middle">{label}</text>
        </>
      )}
    </g>
  );
}

export function Drawing({ kind, look, size, uid, title }: { kind: ConfigKind; look: Look; size: { w: number; h: number; d: number }; uid: string; title: string }) {
  const F = (k: "f" | "b" | "t", f: Finish) => fill(f, `${uid}-${k}`);
  const top = look.top;
  let body: React.ReactNode = null;
  let box = { x: 100, y: 60, w: 600, h: 400 }; // для розмірних ліній

  if (kind === "kitchen" || kind === "island") {
    const island = kind === "island";
    box = { x: 80, y: 70, w: 640, h: 380 };
    body = (
      <>
        {/* фартух */}
        <rect x="200" y="200" width="520" height="92" fill={top ? F("t", top) : "#d9d3c6"} opacity=".55" />
        {/* колона */}
        <rect x="80" y="70" width="120" height="380" fill={F("b", look.body)} />
        <Doors x={80} y={70} w={120} h={150} n={1} look={look} uid={uid} handle="bottom" />
        <Doors x={80} y={220} w={120} h={218} n={1} look={look} uid={uid} handle="side" />
        {/* верхній ряд */}
        <rect x="200" y="70" width="520" height="130" fill={F("b", look.body)} />
        <Doors x={200} y={70} w={520} h={130} n={4} look={look} uid={uid} handle="bottom" />
        {/* нижній ряд */}
        <rect x="200" y="306" width="520" height="132" fill={F("b", look.body)} />
        <Doors x={200} y={306} w={520} h={132} n={4} look={look} uid={uid} drawers={1} />
        {top && <rect x="196" y="292" width="528" height="14" fill={F("t", top)} stroke="rgba(26,27,25,.35)" strokeWidth="1" />}
        <rect x="80" y="438" width="640" height="12" fill="#1f201e" opacity=".85" />
        {island && (
          <g className="cfg__island">
            <rect x="250" y="352" width="380" height="96" fill={F("f", look.facade)} stroke={gap(look.facade)} />
            <Doors x={250} y={352} w={380} h={96} n={3} look={look} uid={uid} />
            {top && <rect x="232" y="338" width="416" height="14" fill={F("t", top)} stroke="rgba(26,27,25,.4)" />}
            <rect x="250" y="448" width="380" height="8" fill="#1f201e" opacity=".85" />
          </g>
        )}
      </>
    );
  } else if (kind === "wardrobe") {
    box = { x: 150, y: 56, w: 500, h: 404 };
    body = (
      <>
        <rect x="150" y="56" width="500" height="390" fill={F("b", look.body)} />
        <Doors x={150} y={56} w={500} h={70} n={4} look={look} uid={uid} handle="bottom" />
        <Doors x={150} y={126} w={500} h={320} n={4} look={look} uid={uid} handle="side" />
        <rect x="150" y="446" width="500" height="14" fill="#1f201e" opacity=".85" />
      </>
    );
  } else if (kind === "low") {
    box = { x: 110, y: 236, w: 580, h: 210 };
    body = (
      <>
        {top && <rect x="104" y="222" width="592" height="14" fill={F("t", top)} stroke="rgba(26,27,25,.35)" />}
        <rect x="110" y="236" width="580" height="180" fill={F("b", look.body)} />
        <Doors x={110} y={236} w={580} h={180} n={4} look={look} uid={uid} drawers={1} />
        <rect x="130" y="416" width="8" height="30" fill="#1f201e" />
        <rect x="662" y="416" width="8" height="30" fill="#1f201e" />
      </>
    );
  } else if (kind === "shelf") {
    box = { x: 130, y: 60, w: 540, h: 400 };
    const shelves = [];
    for (let i = 1; i < 5; i++) shelves.push(<rect key={i} x="138" y={60 + i * 62} width="524" height="8" fill={F("f", look.facade)} />);
    const posts = [];
    for (let i = 1; i < 3; i++) posts.push(<rect key={i} x={130 + i * 180 - 4} y="60" width="8" height="310" fill={F("f", look.facade)} />);
    body = (
      <>
        <rect x="130" y="60" width="540" height="310" fill={F("b", look.body)} opacity=".55" />
        <rect x="130" y="60" width="540" height="310" fill="none" stroke="rgba(26,27,25,.35)" strokeWidth="8" />
        {shelves}
        {posts}
        <rect x="130" y="370" width="540" height="78" fill={F("b", look.body)} />
        <Doors x={130} y={370} w={540} h={78} n={3} look={look} uid={uid} />
        <rect x="130" y="448" width="540" height="12" fill="#1f201e" opacity=".85" />
      </>
    );
  } else if (kind === "table") {
    box = { x: 110, y: 250, w: 580, h: 200 };
    body = (
      <>
        <rect x="110" y="250" width="580" height="24" fill={top ? F("t", top) : F("f", look.facade)} stroke="rgba(26,27,25,.4)" />
        <rect x="140" y="274" width="520" height="22" fill={F("f", look.facade)} opacity=".85" />
        <rect x="150" y="296" width="20" height="154" fill={F("b", look.body)} />
        <rect x="630" y="296" width="20" height="154" fill={F("b", look.body)} />
        <rect x="380" y="296" width="40" height="8" fill={look.handle.color} opacity={look.handle.id === "gola" ? 0 : 1} />
      </>
    );
  } else {
    // ліжко
    box = { x: 110, y: 170, w: 580, h: 280 };
    body = (
      <>
        <rect x="110" y="170" width="580" height="150" fill={F("f", look.facade)} stroke={gap(look.facade)} />
        <rect x="140" y="196" width="520" height="98" fill={F("b", look.body)} opacity=".5" />
        <rect x="96" y="330" width="608" height="70" fill={F("f", look.facade)} stroke={gap(look.facade)} />
        <rect x="120" y="300" width="560" height="34" rx="10" fill="#f6f3ec" stroke="rgba(26,27,25,.25)" />
        <rect x="120" y="400" width="14" height="50" fill={F("b", look.body)} />
        <rect x="666" y="400" width="14" height="50" fill={F("b", look.body)} />
      </>
    );
  }

  return (
    <svg className="cfg__svg" viewBox="0 0 800 540" role="img" aria-label={`Креслення: ${title}`}>
      <Patterns look={look} uid={uid} />
      <rect width="800" height="540" fill={`url(#${uid}-grid)`} />
      <line x1="40" y1="460" x2="760" y2="460" className="cfg__floor" />
      <g className="cfg__body" key={`${look.facade.id}-${look.body.id}-${look.top?.id}-${look.handle.id}`}>
        {body}
      </g>
      <Dim x1={box.x} y1={500} x2={box.x + box.w} y2={500} label={`${fmt(size.w)} мм`} />
      <Dim x1={box.x + box.w + 34} y1={box.y} x2={box.x + box.w + 34} y2={box.y + box.h} label={`${fmt(size.h)} мм`} vertical />
    </svg>
  );
}
