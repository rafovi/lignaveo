import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { PRODUCTS, productHref } from "@/data/catalog";
import { PROJECTS, projectHref } from "@/data/projects";
import { MATERIALS } from "@/data/materials";
import { GROUPS } from "@/data/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string, priority = 0.6): MetadataRoute.Sitemap[number] => ({ url: SITE.url + p, changeFrequency: "monthly", priority });
  return [
    u("/", 1),
    ...["/catalog/", "/materials/", "/projects/", "/prices/", "/calculator/", "/about/", "/contacts/"].map((p) => u(p, 0.8)),
    ...GROUPS.flatMap((g) => [u(`/catalog/${g.slug}/`, 0.7), ...g.subs.map((s) => u(`/catalog/${g.slug}/${s.slug}/`, 0.6))]),
    ...PRODUCTS.map((p) => u(productHref(p), 0.5)),
    ...MATERIALS.map((m) => u(`/materials/${m.slug}/`, 0.5)),
    ...PROJECTS.map((p) => u(projectHref(p), 0.5)),
  ];
}
