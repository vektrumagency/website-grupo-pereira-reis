import Link from "next/link";
import { SERVICES } from "@/lib/content";
import { Eyebrow } from "./eyebrow";
import { Reveal } from "./reveal";

// Duas colunas: o título fica preso à esquerda enquanto a lista numerada das
// quatro áreas passa à direita.
export function Services() {
  return (
    <section
      id="servicos"
      className="grid gap-14 bg-black px-6 py-24 lg:grid-cols-[0.9fr_1.1fr] lg:gap-24 lg:px-20 lg:py-36"
    >
      <Reveal className="lg:sticky lg:top-32 lg:self-start">
        <Eyebrow className="mb-6 text-gold">Serviços</Eyebrow>
        <h2 className="max-w-md text-[clamp(1.8rem,4vw,3rem)] font-light leading-[1.15] text-bone">
          Quatro áreas, <span className="text-gold-sheen">uma só visão</span>{" "}
          sobre cada ativo.
        </h2>
        <Link
          href="/projetos"
          className="nav-link mt-10 inline-block text-[0.72rem] font-medium uppercase tracking-[0.18em] text-gold-light"
        >
          Ver projetos →
        </Link>
      </Reveal>

      <ol className="border-t border-bone/15">
        {SERVICES.map((service, i) => (
          <Reveal key={service.icon} delay={i * 0.08}>
            <li className="group relative grid grid-cols-[3.5rem_1fr] gap-x-4 border-b border-bone/15 py-9 lg:py-11">
              {/* Ao passar o rato, uma linha dourada corre por cima do separador. */}
              <span
                aria-hidden
                className="absolute inset-x-0 -bottom-px h-px origin-left scale-x-0 bg-gold transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-x-100 motion-reduce:transition-none"
              />
              <span className="pt-2 text-[0.95rem] font-normal text-gold transition-colors duration-500 group-hover:text-gold-light">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div>
                <h3 className="text-[clamp(1.3rem,2.4vw,1.9rem)] font-light leading-tight text-bone transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-2 motion-reduce:transition-none">
                  {service.title}
                </h3>
                <p className="mt-3 max-w-md text-[0.95rem] font-light leading-[1.8] text-bone/70">
                  {service.description}
                </p>
              </div>
            </li>
          </Reveal>
        ))}
      </ol>
    </section>
  );
}
