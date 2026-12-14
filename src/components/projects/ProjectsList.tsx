"use client";

import Link from "next/link";
import { useState } from "react";
import { PROJECTS, PROJECT_TYPES, projectHref } from "@/data/projects";
import { Photo } from "@/components/Photo";
import { FavButton } from "@/components/ui/FavButton";
import { ScrollRow } from "@/components/ui/ScrollRow";

/** Проєкти: фільтр за типом приміщення, великі картки у дві колонки зі зсувом. */
export function ProjectsList() {
  const [type, setType] = useState("");
  const list = PROJECTS.filter((p) => !type || p.type === type);
  return (
    <div className="prj">
      <ScrollRow label="Тип приміщення" className="prj__tabs">
        <button type="button" className="tab" aria-pressed={!type} onClick={() => setType("")}>
          Усі <sup>{PROJECTS.length}</sup>
        </button>
        {PROJECT_TYPES.map((t) => (
          <button key={t.id} type="button" className="tab" aria-pressed={type === t.id} onClick={() => setType(t.id)}>
            {t.label} <sup>{PROJECTS.filter((p) => p.type === t.id).length}</sup>
          </button>
        ))}
      </ScrollRow>
      <ul className="prj__grid" key={type}>
        {list.map((p, i) => (
          <li key={p.slug} className="prj__item" style={{ "--i": i } as React.CSSProperties}>
            <article className="prj__card">
              <Link href={projectHref(p)} className="prj__link">
                <Photo name={p.cover} alt={p.title} className="prj__photo" sizes="(max-width: 767px) 100vw, 50vw" />
                <span className="prj__meta mono">
                  <span>{String(PROJECTS.indexOf(p) + 1).padStart(2, "0")}</span>
                  <span>{p.place}</span>
                  <span>{p.year}</span>
                </span>
                <h2 className="t-3 prj__title">{p.title}</h2>
                <p className="prj__lead">{p.lead}</p>
                <span className="prj__facts mono">
                  <span>{p.area}</span>
                  <span>{p.term}</span>
                  <span>{p.budget}</span>
                </span>
              </Link>
              <div className="pcard__fav">
                <FavButton id={`proj:${p.slug}`} title={p.title} />
              </div>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}
