"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { Eyebrow } from "./eyebrow";
import { Reveal } from "./reveal";

// O ciclo de um ativo em quatro passos, cada um com a área do grupo que o faz.
// Em desktop a linha corre na horizontal; em telemóvel desce pela esquerda.
// Uma linha dourada desenha-se por cima da cinzenta à medida que se faz scroll
// e acende cada passo quando lá chega.
const STEPS = [
  { verb: "Encontrar", area: "Investimento imobiliário" },
  { verb: "Financiar", area: "Capital e financiamento" },
  { verb: "Construir", area: "Projetos e obras" },
  { verb: "Vender", area: "Mediação imobiliária" },
];

function StepDot({ progress, at }: { progress: MotionValue<number>; at: number }) {
  const on = useTransform(progress, [at - 0.04, at + 0.04], [0, 1]);
  const scale = useTransform(on, [0, 1], [0.6, 1.4]);
  return (
    <span aria-hidden className="absolute -left-8 top-2 h-[7px] w-[7px] lg:-top-12 lg:left-0">
      <span className="absolute inset-0 rounded-full bg-bone/30" />
      <motion.span style={{ opacity: on, scale }} className="absolute inset-0 rounded-full bg-gold" />
    </span>
  );
}

export function Manifesto() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 85%", "end 45%"] });

  return (
    <section className="border-t border-bone/10 bg-black px-6 py-24 lg:px-20 lg:py-36">
      <Reveal>
        <Eyebrow className="mb-6 text-gold">O ciclo de cada ativo</Eyebrow>
        <h2 className="max-w-2xl text-[clamp(1.8rem,4vw,3rem)] font-light leading-[1.15] text-bone">
          Do primeiro ao último passo,{" "}
          <span className="text-gold-sheen">um só interlocutor.</span>
        </h2>
      </Reveal>

      <ol ref={ref} className="relative mt-16 grid gap-12 pl-8 lg:mt-24 lg:grid-cols-4 lg:gap-8 lg:pl-0 lg:pt-12">
        <span
          aria-hidden
          className="absolute left-[3px] top-2 bottom-2 w-px bg-bone/15 lg:left-0 lg:right-0 lg:top-[3px] lg:bottom-auto lg:h-px lg:w-auto"
        />
        {/* Telemóvel: desce. Desktop: corre para a direita. */}
        <motion.span
          aria-hidden
          style={{ scaleY: scrollYProgress }}
          className="absolute left-[3px] top-2 bottom-2 w-px origin-top bg-gold lg:hidden"
        />
        <motion.span
          aria-hidden
          style={{ scaleX: scrollYProgress }}
          className="absolute left-0 right-0 top-[3px] hidden h-px origin-left bg-gold lg:block"
        />
        {STEPS.map((step, i) => (
          <li key={step.verb} className="relative">
            <StepDot progress={scrollYProgress} at={i / STEPS.length + 0.02} />
            <Reveal delay={i * 0.12}>
              <span className="text-[0.95rem] text-gold">{String(i + 1).padStart(2, "0")}</span>
              <p className="mt-3 text-[clamp(1.6rem,2.6vw,2.2rem)] font-light leading-none text-bone">
                {step.verb}
              </p>
              <p className="mt-4 text-[0.95rem] font-light text-bone/70">{step.area}</p>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
