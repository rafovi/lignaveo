import type { Metadata } from "next";
import { BASE } from "./asset";
import { SITE } from "@/data/site";

/** Метаданные страницы. Next не добавляет basePath к адресам в метаданных — добавляем сами. */
export function pageMeta({ title, description, path, image }: { title: string; description: string; path: string; image?: string }): Metadata {
  const url = `${BASE}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: `${title} — LIGNAVEO`,
      description,
      url,
      type: "website",
      locale: "uk_UA",
      siteName: SITE.fullName,
      // openGraph страницы заменяет корневой целиком — картинку указываем явно
      images: [{ url: image ?? `${BASE}/opengraph-image.jpg`, width: 1200, height: 630, alt: "LIGNAVEO — меблі на замовлення в Києві" }],
    },
  };
}
