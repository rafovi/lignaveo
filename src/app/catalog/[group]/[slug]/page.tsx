import { notFound } from "next/navigation";
import { PageHead } from "@/components/PageHead";
import { CatalogBrowser } from "@/components/catalog/CatalogBrowser";
import { Crumbs } from "@/components/ui/Crumbs";
import { GROUPS } from "@/data/site";
import { productsIn } from "@/data/catalog";
import { pageMeta } from "@/lib/seo";
import { photo } from "@/lib/asset";

export const dynamicParams = false;
export function generateStaticParams() {
  return GROUPS.flatMap((g) => g.subs.map((s) => ({ group: g.slug, slug: s.slug })));
}

export async function generateMetadata({ params }: { params: Promise<{ group: string; slug: string }> }) {
  const { group, slug } = await params;
  const g = GROUPS.find((x) => x.slug === group)!;
  const s = g.subs.find((x) => x.slug === slug)!;
  const first = productsIn(g.slug, s.slug)[0];
  return pageMeta({
    title: `${s.label} на замовлення`,
    description: `${s.label} за індивідуальними розмірами: матеріали, ціни «від», конструктор оздоблення. LIGNAVEO, Київ.`,
    path: `/catalog/${g.slug}/${s.slug}/`,
    image: first ? photo(first.photo).l : undefined,
  });
}

export default async function Page({ params }: { params: Promise<{ group: string; slug: string }> }) {
  const { group, slug } = await params;
  const g = GROUPS.find((x) => x.slug === group);
  const s = g?.subs.find((x) => x.slug === slug);
  if (!g || !s) notFound();
  return (
    <>
      <PageHead
        eyebrow={g.label}
        title={s.label}
        lead={g.lead}
        crumbs={<Crumbs items={[{ label: "Каталог", href: "/catalog/" }, { label: g.label, href: `/catalog/${g.slug}/` }, { label: s.label }]} />}
      />
      <section className="wrap cat-page">
        <CatalogBrowser group={g.slug} sub={s.slug} />
      </section>
    </>
  );
}
