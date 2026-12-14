import type { Metadata, Viewport } from "next";
import { Tenor_Sans, Onest, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import "./sections.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveals } from "@/components/Reveal";
import { Magnet } from "@/components/Magnet";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Search } from "@/components/Search";
import { SITE } from "@/data/site";

// Tenor Sans: є, і, ї, ґ — на місці (у Jost їх немає, браузер підставляв чужі літери)
const display = Tenor_Sans({
  variable: "--font-tenor",
  subsets: ["latin", "cyrillic"],
  weight: "400",
  display: "swap",
});

const text = Onest({
  variable: "--font-onest",
  subsets: ["latin", "cyrillic"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

const mono = IBM_Plex_Mono({
  variable: "--font-plex",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.origin),
  title: {
    default: "LIGNAVEO — меблі на замовлення в Києві · Custom Furniture",
    template: "%s — LIGNAVEO",
  },
  description:
    "LIGNAVEO — проєктування і виробництво меблів за індивідуальними розмірами: кухні, шафи, гардеробні, меблі для дому й офісу. Київ. Демонстраційний проєкт.",
  applicationName: SITE.fullName,
  openGraph: {
    type: "website",
    locale: "uk_UA",
    siteName: SITE.fullName,
    title: "LIGNAVEO — меблі на замовлення в Києві",
    description: "Кухні, шафи, гардеробні й меблі для всієї квартири за індивідуальними розмірами. Замір і 3D-проєкт. Демонстраційний проєкт.",
    url: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/`,
    images: [{ url: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/opengraph-image.jpg`, width: 1200, height: 630, alt: "LIGNAVEO — меблі на замовлення в Києві" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#f2efe8",
  width: "device-width",
  initialScale: 1,
};

// Фіксуємо висоту екрана в --vh: у Telegram/Instagram на iPhone висота змінюється під час прокрутки.
// Запам'ятовуємо лише значення > 200 px (iPhone іноді віддає 0 при відкритті з іншого застосунку).
const vhScript = `(function(){var w=innerWidth,d=document.documentElement,mouse=matchMedia('(hover: hover)').matches,ok=0;d.classList.add('js');function s(){var h=innerHeight;if(h>200){d.style.setProperty('--vh',h/100+'px');ok=1}}s();addEventListener('resize',function(){if(mouse||!ok||innerWidth!==w){w=innerWidth;s()}})})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="uk" className={`${display.variable} ${text.variable} ${mono.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: vhScript }} />
      </head>
      <body>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">
          {children}
        </main>
        <Footer />
        <Search />
        <SmoothScroll />
        <Reveals />
        <Magnet />
      </body>
    </html>
  );
}
