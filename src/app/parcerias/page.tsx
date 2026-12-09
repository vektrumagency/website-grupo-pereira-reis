import type { Metadata } from "next";
import { Eyebrow } from "@/components/eyebrow";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { PartnerForm } from "@/components/partner-form";
import { PointGrid } from "@/components/point-grid";
import { Reveal } from "@/components/reveal";
import { PARTNER_BOOKING_URL, PARTNER_POINTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Parcerias",
  description:
    "Construtores, arquitetos, promotores, intermediários de crédito e advogados: marque uma reunião com o André Pereira dos Reis.",
  alternates: { canonical: "/parcerias" },
};

export default function PartnersPage() {
  return (
    <main className="relative bg-black text-bone">
      <Nav />

      <section className="px-6 pt-40 pb-16 lg:px-20 lg:pt-52 lg:pb-24">
        <Reveal>
          <Eyebrow className="mb-8 text-gold">Parcerias</Eyebrow>
          <h1 className="max-w-3xl text-[clamp(2.4rem,7vw,4rem)] font-light leading-[1.05]">
            Cada operação junta
            <br className="hidden sm:block" />
            <span className="text-gold-sheen">os melhores parceiros.</span>
          </h1>
          <p className="mt-8 max-w-lg text-sm font-light leading-[1.9] text-bone/70">
            Construção, arquitetura, promoção, crédito e direito imobiliário: o APR
            360° trabalha com profissionais de confiança em cada fase. Se é um
            deles, marque uma reunião com o André.
          </p>
        </Reveal>
      </section>

      <section className="px-6 pb-24 lg:px-20 lg:pb-36">
        <PointGrid points={PARTNER_POINTS} />
      </section>

      <section id="reuniao" className="border-t border-gold/15 px-6 pt-24 pb-10 lg:px-20 lg:pt-36">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <Reveal>
            <Eyebrow className="mb-8 text-gold">Reunião</Eyebrow>
            <h2 className="max-w-md text-[clamp(2rem,5vw,3.2rem)] font-light leading-[1.1]">
              Trinta minutos para{" "}
              <span className="text-gold-sheen">nos conhecermos.</span>
            </h2>
            <p className="mt-8 max-w-sm text-sm font-light leading-[1.9] text-bone/70">
              {PARTNER_BOOKING_URL
                ? "Escolha o dia e a hora diretamente na agenda do André."
                : "Diga-nos quem é e quando lhe dá jeito. O André confirma o dia e a hora."}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            {PARTNER_BOOKING_URL ? (
              <iframe
                src={PARTNER_BOOKING_URL}
                title="Marcar reunião com o André Pereira dos Reis"
                className="h-[640px] w-full border border-gold/20 bg-bone"
              />
            ) : (
              <PartnerForm />
            )}
          </Reveal>
        </div>
        <Footer />
      </section>
    </main>
  );
}
