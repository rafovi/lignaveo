import { PageHead } from "@/components/PageHead";
import { CatalogBrowser } from "@/components/catalog/CatalogBrowser";
import { Crumbs } from "@/components/ui/Crumbs";
import { pageMeta } from "@/lib/seo";
import { PRODUCTS } from "@/data/catalog";

export const metadata = pageMeta({
  title: "Каталог меблів",
  description: "Кухні, шафи й гардеробні, меблі для кімнат і окремі вироби на замовлення в Києві: фільтри за стилем, матеріалом і ціною.",
  path: "/catalog/",
});

export default function Page() {
  return (
    <>
      <PageHead eyebrow="Каталог" title="Каталог меблів" lead={`${PRODUCTS.length} рішень, які ми адаптуємо під ваші розміри, матеріали й бюджет. Ціни — орієнтир «від» за базовий розмір.`} crumbs={<Crumbs items={[{ label: "Каталог" }]} />} />
      <section className="wrap cat-page">
        <CatalogBrowser />
      </section>
    </>
  );
}
