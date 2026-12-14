import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { CatalogBrowser } from "@/components/catalog/CatalogBrowser";
import { Crumbs } from "@/components/ui/Crumbs";
import { GROUPS } from "@/data/site";
import { pageMeta } from "@/lib/seo";
import { photo } from "@/lib/asset";

export const dynamicParams = false;
export function generateStaticParams() {
  return GROUPS.map((g) => ({ group: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ group: string }> }) {
  const { group } = await params;
  const g = GROUPS.find((x) => x.slug === group)!;
  return pageMeta({ title: `${g.label} на замовлення`, description: `${g.lead} Київ, LIGNAVEO.`, path: `/catalog/${g.slug}/`, image: photo(`c-${g.slug}`).l });
}

export default async function Page({ params }: { params: Promise<{ group: string }> }) {
  const { group } = await params;
  const g = GROUPS.find((x) => x.slug === group);
  if (!g) notFound();
  return (
    <>
      <PageHead eyebrow="Каталог" title={g.label} lead={g.lead} crumbs={<Crumbs items={[{ label: "Каталог", href: "/catalog/" }, { label: g.label }]} />} />
      <section className="wrap cat-page">
        <CatalogBrowser group={g.slug} />
      </section>
    </>
  );
}
