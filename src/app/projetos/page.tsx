import Link from "next/link";
import type { Metadata } from "next";
import { Eyebrow } from "@/components/eyebrow";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { ProjectStory } from "@/components/project-story";
import { Reveal } from "@/components/reveal";
import { PROJECTS } from "@/lib/content";

export const metadata: Metadata = {
  title: "Projetos",
  description:
    "Obras, mediação, investimentos e operações de financiamento do APR 360° Capital Group.",
  alternates: { canonical: "/projetos" },
};

export default function ProjectsPage() {
  return (
    <main className="relative bg-black text-bone">
      <Nav />

      <section className="px-6 pt-40 pb-16 lg:px-20 lg:pt-52 lg:pb-24">
        <Reveal>
          <Eyebrow className="mb-8 text-gold">Projetos</Eyebrow>
          <h1 className="max-w-3xl text-[clamp(2.4rem,7vw,5.5rem)] font-light leading-[1.02]">
            Obra feita,
            <br />
            <span className="text-gold-sheen">valor entregue.</span>
          </h1>
          <p className="mt-8 max-w-lg text-sm font-light leading-[1.9] text-bone/70">
            Uma seleção de projetos nas quatro áreas do grupo, da construção de
            raiz à estruturação do financiamento.
          </p>
          <p className="mt-4 text-[0.75rem] text-bone/30">
            (projetos de exemplo, a substituir pelos casos reais)
          </p>
        </Reveal>
      </section>

      <section className="flex flex-col gap-32 px-6 pb-24 md:gap-48 lg:px-20 lg:pb-36">
        {PROJECTS.map((project, i) => (
          <ProjectStory key={project.slug} project={project} index={i} flip={i % 2 === 1} />
        ))}
      </section>

      <section className="px-6 pb-10 lg:px-20">
        <Reveal className="flex flex-col items-start justify-between gap-8 border-t border-gold/15 pt-20 md:flex-row md:items-end">
          <h2 className="max-w-xl text-[clamp(1.8rem,4vw,3rem)] font-light leading-[1.15]">
            Tem um projeto em mente?
          </h2>
          <Link
            href="/#contacto"
            className="border border-gold px-8 py-4 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-gold-light transition-colors hover:bg-gold hover:text-black"
          >
            Falar connosco
          </Link>
        </Reveal>
        <Footer />
      </section>
    </main>
  );
}
