import { PageHead } from "@/components/PageHead";
import { Crumbs } from "@/components/ui/Crumbs";
import { ProjectsList } from "@/components/projects/ProjectsList";
import { Cta } from "@/components/home/Cta";
import { pageMeta } from "@/lib/seo";
import { photo } from "@/lib/asset";

export const metadata = pageMeta({
  title: "Наші проєкти",
  description: "Кухні, вітальні, спальні, ванні й дитячі, виготовлені LIGNAVEO: концепція, матеріали, терміни й бюджети. Демонстраційне портфоліо.",
  path: "/projects/",
  image: photo("hero").l,
});

export default function Page() {
  return (
    <>
      <PageHead
        eyebrow="Проєкти"
        title="Наші проєкти"
        lead="Кожен інтер'єр — окрема історія: задача, концепція, матеріали й терміни. Бюджети вказані орієнтовно, для демонстрації."
        crumbs={<Crumbs items={[{ label: "Наші проєкти" }]} />}
      />
      <section className="wrap prj-page">
        <ProjectsList />
      </section>
      <Cta n="—" title="Хочете так само? Почнемо із заміру" />
    </>
  );
}
