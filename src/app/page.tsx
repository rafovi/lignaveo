import { Hero } from "@/components/home/Hero";
import { Advantages, Categories, SecHead } from "@/components/home/Sections";
import { ProjectsRibbon } from "@/components/home/ProjectsRibbon";
import { FacadeLab } from "@/components/home/FacadeLab";
import { Stages } from "@/components/home/Stages";
import { MiniCalc } from "@/components/home/MiniCalc";
import { Production } from "@/components/home/Production";
import { Cta } from "@/components/home/Cta";
import { Faq } from "@/components/ui/Faq";
import { FAQ_HOME } from "@/data/faq";

// канонічна адреса лише для головної (у корені її не ставимо — інакше успадкують усі сторінки)
export const metadata = { alternates: { canonical: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/` } };

export default function Home() {
  return (
    <>
      <Hero />
      <Categories />
      <ProjectsRibbon />
      <Advantages />
      <FacadeLab />
      <Stages />
      <MiniCalc />
      <Production />
      <section className="sec faq-sec" aria-labelledby="faq-h">
        <div className="wrap faq-sec__grid">
          <SecHead n="08" label="Питання" title="Що зазвичай питають до заміру" link={{ href: "/prices/", label: "Ціни та умови" }} />
          <span id="faq-h" className="sr-only">Часті питання</span>
          <Faq items={FAQ_HOME} />
        </div>
      </section>
      <Cta />
    </>
  );
}
