import type { Metadata } from "next";
import { Eyebrow } from "@/components/eyebrow";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { OffMarketCard } from "@/components/off-market-card";
import { OffMarketForm } from "@/components/off-market-form";
import { Reveal } from "@/components/reveal";
import { ACTIVE_SEARCHES, OFF_MARKET } from "@/lib/content";

export const metadata: Metadata = {
  title: "Off Market",
  description:
    "Prédios, terrenos e projetos apresentados com discrição a investidores e compradores qualificados.",
  alternates: { canonical: "/off-market" },
};

export default function OffMarketPage() {
  return (
    <main className="relative bg-black text-bone">
      <Nav />

      <section className="px-6 pt-40 pb-16 lg:px-20 lg:pt-52 lg:pb-24">
        <Reveal>
          <Eyebrow className="mb-8 text-gold">Off Market</Eyebrow>
          <h1 className="max-w-3xl text-[clamp(2.4rem,7vw,5.5rem)] font-light leading-[1.02]">
            Oportunidades
            <br />
            <span className="text-gold-sheen">reservadas.</span>
          </h1>
          <p className="mt-8 max-w-lg text-sm font-light leading-[1.9] text-bone/70">
            Há proprietários que preferem não anunciar. Apresentamos estes ativos
            com discrição, a investidores e compradores qualificados, e o dossier
            completo segue depois de uma primeira conversa.
          </p>
          <p className="mt-4 text-[0.75rem] text-bone/30">
            (oportunidades de exemplo, a substituir pelas reais)
          </p>
        </Reveal>
      </section>

      <section className="px-6 pb-24 lg:px-20 lg:pb-36">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {OFF_MARKET.map((item, i) => (
            <Reveal key={item.slug} delay={(i % 3) * 0.1}>
              <OffMarketCard item={item} />
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-gold/15 px-6 py-24 lg:px-20 lg:py-36">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.4fr] lg:gap-24">
          <Reveal>
            <Eyebrow className="mb-8 text-gold">Procuras ativas</Eyebrow>
            <h2 className="max-w-md text-[clamp(1.8rem,4vw,3rem)] font-light leading-[1.15]">
              O que os nossos investidores{" "}
              <span className="text-gold-sheen">procuram agora.</span>
            </h2>
            <p className="mt-8 max-w-sm text-sm font-light leading-[1.9] text-bone/70">
              Se tem um imóvel que encaixa, como proprietário ou consultor,
              apresente-o. Cada proposta é analisada com reserva.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <ul className="border-t border-gold/15">
              {ACTIVE_SEARCHES.map((search, i) => (
                <li key={search.kind + search.zone} className="border-b border-gold/15">
                  <a
                    href={`#propor-${i}`}
                    className="group grid gap-3 py-7 sm:grid-cols-[1.4fr_1fr_auto] sm:items-center sm:gap-8"
                  >
                    <div>
                      <p className="text-[1.05rem] font-light text-bone">{search.kind}</p>
                      <p className="mt-2 text-[0.72rem] uppercase tracking-[0.18em] text-bone/70">
                        {search.zone}
                        {search.note ? ` · ${search.note}` : ""}
                      </p>
                    </div>
                    <p className="text-[0.72rem] uppercase tracking-[0.15em] text-bone/70">
                      {search.budget} · {search.horizon}
                    </p>
                    <span className="text-[0.72rem] font-medium uppercase tracking-[0.18em] text-gold-light transition-transform duration-500 group-hover:translate-x-1">
                      Tenho um imóvel →
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      <section id="pedido" className="border-t border-gold/15 px-6 pt-24 pb-10 lg:px-20 lg:pt-36">
        <div className="grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
          <Reveal>
            <Eyebrow className="mb-8 text-gold">Pedido reservado</Eyebrow>
            <h2 className="max-w-md text-[clamp(2rem,5vw,3.6rem)] font-light leading-[1.1]">
              Procura algo que{" "}
              <span className="text-gold-sheen">não está aqui?</span>
            </h2>
            <p className="mt-8 max-w-sm text-sm font-light leading-[1.9] text-bone/70">
              Diga-nos o que procura, ou o que tem para apresentar. A maioria das
              oportunidades nunca chega a ser publicada.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <OffMarketForm />
          </Reveal>
        </div>
        <Footer />
      </section>
    </main>
  );
}
