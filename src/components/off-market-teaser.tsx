import Image from "next/image";
import Link from "next/link";
import { OFF_MARKET, type OffMarketItem } from "@/lib/content";
import { Eyebrow } from "./eyebrow";
import { Reveal } from "./reveal";

// Faixa da home: texto à esquerda, uma oportunidade em grande e duas pequenas.
export function OffMarketTeaser() {
  const [main, ...rest] = OFF_MARKET.slice(0, 3);

  return (
    <section
      id="off-market"
      className="grid gap-12 border-t border-bone/10 bg-black px-6 py-24 lg:grid-cols-[0.75fr_2fr] lg:gap-16 lg:px-20 lg:py-36"
    >
      <Reveal className="flex flex-col justify-between gap-10">
        <div>
          <Eyebrow className="mb-6 text-gold">Off Market</Eyebrow>
          <h2 className="text-[clamp(1.8rem,3.4vw,2.8rem)] font-light leading-[1.15] text-bone">
            Nem todas as oportunidades{" "}
            <span className="text-gold-sheen">são públicas.</span>
          </h2>
          <p className="mt-6 max-w-xs text-[0.95rem] font-light leading-[1.8] text-bone/70">
            Prédios, terrenos e projetos apresentados com discrição a quem
            procura algo concreto.
          </p>
        </div>
        <Link
          href="/off-market"
          className="nav-link w-fit text-[0.72rem] font-medium uppercase tracking-[0.18em] text-gold-light"
        >
          Ver oportunidades →
        </Link>
      </Reveal>

      <div className="grid gap-6 sm:grid-cols-[1.6fr_1fr]">
        <Reveal delay={0.1} className="sm:h-full">
          <Tile item={main} className="aspect-[4/3] sm:aspect-auto sm:h-full sm:min-h-[460px]" large />
        </Reveal>
        <div className="grid gap-6">
          {rest.map((item, i) => (
            <Reveal key={item.slug} delay={0.2 + i * 0.1}>
              <Tile item={item} className="aspect-[4/3]" />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Tile({ item, className, large }: { item: OffMarketItem; className: string; large?: boolean }) {
  return (
    <Link href={`/off-market#ref-${item.slug}`} className={`group relative block overflow-hidden ${className}`}>
      <Image
        src={item.cover}
        alt=""
        fill
        sizes={large ? "(min-width: 1024px) 45vw, 100vw" : "(min-width: 1024px) 25vw, 100vw"}
        className="photo-tone object-cover transition-transform duration-[1.6s] group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
        <p className="text-[0.7rem] uppercase tracking-[0.18em] text-gold-light">
          {item.kind} · {item.zone}
        </p>
        <p className={`mt-2 font-light leading-tight text-bone ${large ? "text-[1.7rem]" : "text-[1.2rem]"}`}>
          {item.name}
        </p>
        <p className="mt-1 text-[0.8rem] text-bone/70">
          {[...item.facts, item.status].join(" · ")}
        </p>
      </div>
    </Link>
  );
}
