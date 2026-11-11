import { ABOUT_IMAGE } from "@/lib/content";
import { Eyebrow } from "./eyebrow";
import { ParallaxPhoto } from "./parallax-photo";
import { Reveal } from "./reveal";

export function About() {
  return (
    <section
      id="sobre"
      className="grid gap-12 bg-bone px-6 py-24 text-ink lg:grid-cols-2 lg:items-stretch lg:gap-20 lg:px-20 lg:py-36"
    >
      <ParallaxPhoto
        src={ABOUT_IMAGE}
        alt=""
        sizes="(min-width: 1024px) 50vw, 100vw"
        className="relative aspect-[4/5] lg:aspect-auto lg:min-h-[560px]"
      />

      <div className="flex flex-col justify-center">
        <Reveal delay={0.1}>
          <Eyebrow className="mb-6 text-gold-dark">Sobre</Eyebrow>
          <h2 className="text-[clamp(1.8rem,4vw,3rem)] font-light leading-[1.15]">
            André Pereira dos Reis
          </h2>
          <p className="mt-8 max-w-lg text-[1.02rem] font-light leading-[1.85] text-ink/80">
            André Pereira dos Reis construiu o seu percurso em torno de um
            princípio simples: cada projeto merece o mesmo rigor do primeiro
            ao último dia. Passou pela mediação imobiliária e pela gestão de
            obra e hoje reúne, no APR 360° Capital Group, o projeto, a
            construção, o investimento e o capital de cada operação.
          </p>
          <p className="mt-4 text-[0.75rem] text-ink/45">
            (texto de exemplo, a substituir pelo conteúdo definitivo; o retrato do André entra no lugar da imagem)
          </p>
        </Reveal>
      </div>
    </section>
  );
}
