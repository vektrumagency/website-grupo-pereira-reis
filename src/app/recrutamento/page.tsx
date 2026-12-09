import type { Metadata } from "next";
import { Eyebrow } from "@/components/eyebrow";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { PointGrid } from "@/components/point-grid";
import { RecruitmentForm } from "@/components/recruitment-form";
import { Reveal } from "@/components/reveal";
import { RECRUITMENT_REASONS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Recrutamento",
  description:
    "Candidate-se a consultor(a) imobiliário(a) na equipa do André Pereira dos Reis, na iad Portugal.",
  alternates: { canonical: "/recrutamento" },
};

export default function RecruitmentPage() {
  return (
    <main className="relative bg-black text-bone">
      <Nav />

      <section className="px-6 pt-40 pb-16 lg:px-20 lg:pt-52 lg:pb-24">
        <Reveal>
          <Eyebrow className="mb-8 text-gold">Recrutamento</Eyebrow>
          <h1 className="max-w-3xl text-[clamp(2.4rem,7vw,4rem)] font-light leading-[1.05]">
            Construa a sua carreira
            <br className="hidden sm:block" />
            <span className="text-gold-sheen">no imobiliário.</span>
          </h1>
          <p className="mt-8 max-w-lg text-sm font-light leading-[1.9] text-bone/70">
            O André Pereira dos Reis está a formar a sua equipa de consultores na
            iad Portugal. Procuramos pessoas com vontade de crescer, venham do
            imobiliário ou de outra área: a formação e o acompanhamento ficam
            connosco.
          </p>
        </Reveal>
      </section>

      <section className="px-6 pb-24 lg:px-20 lg:pb-36">
        <Reveal>
          <Eyebrow className="mb-10 text-gold">Porquê a iad</Eyebrow>
        </Reveal>
        <PointGrid points={RECRUITMENT_REASONS} />
      </section>

      <section id="candidatura" className="border-t border-gold/15 px-6 pt-24 pb-10 lg:px-20 lg:pt-36">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <Reveal>
            <Eyebrow className="mb-8 text-gold">Candidatura</Eyebrow>
            <h2 className="max-w-md text-[clamp(2rem,5vw,3.2rem)] font-light leading-[1.1]">
              Dois minutos para{" "}
              <span className="text-gold-sheen">dar o primeiro passo.</span>
            </h2>
            <p className="mt-8 max-w-sm text-sm font-light leading-[1.9] text-bone/70">
              Não precisa de CV. Conte-nos onde está hoje e a nossa equipa
              entrará em contacto consigo para uma primeira conversa.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <RecruitmentForm />
          </Reveal>
        </div>
        <Footer />
      </section>
    </main>
  );
}
