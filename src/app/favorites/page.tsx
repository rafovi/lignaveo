import { PageHead } from "@/components/PageHead";
import { FavoritesView } from "@/components/catalog/FavoritesView";
import { Crumbs } from "@/components/ui/Crumbs";
import { pageMeta } from "@/lib/seo";

export const metadata = { ...pageMeta({ title: "Обране", description: "Обрані вироби, проєкти й збережені конфігурації меблів LIGNAVEO.", path: "/favorites/" }), robots: { index: false } };

export default function Page() {
  return (
    <>
      <PageHead eyebrow="Обране" title="Обране" lead="Вироби, проєкти й конфігурації, які ви зберегли. Дані залишаються лише в цьому браузері." crumbs={<Crumbs items={[{ label: "Обране" }]} />} />
      <section className="wrap cat-page">
        <FavoritesView />
      </section>
    </>
  );
}
