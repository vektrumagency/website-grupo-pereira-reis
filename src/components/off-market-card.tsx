import Image from "next/image";
import Link from "next/link";
import type { OffMarketItem } from "@/lib/content";

// Oportunidade da montra off market: foto e legenda, sem caixa nem selo.
// Nome de código, zona genérica e "Sob consulta"; "Saber mais" leva ao pedido
// de informação já com a referência escolhida.
export function OffMarketCard({ item }: { item: OffMarketItem }) {
  return (
    <article className="group flex h-full flex-col">
      <Link
        href={`/off-market#ref-${item.slug}`}
        aria-label={`Saber mais sobre ${item.name}`}
        className="relative block aspect-[4/3] overflow-hidden bg-bone/5"
      >
        <Image
          src={item.cover}
          alt=""
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
          className="photo-tone object-cover transition-transform duration-[1.6s] group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col pt-6">
        <p className="text-[0.72rem] uppercase tracking-[0.18em] text-gold">
          {item.kind} · {item.zone}
        </p>
        <h3 className="mt-3 text-[1.45rem] font-light leading-tight text-bone">{item.name}</h3>
        <p className="mt-3 mb-6 text-[0.95rem] font-light leading-[1.75] text-bone/70">{item.summary}</p>

        <div className="mt-auto border-t border-bone/15 pt-5">
          <p className="text-[0.85rem] text-bone/70">{[...item.facts, item.status].join(" · ")}</p>
          <div className="mt-2 flex items-baseline justify-between gap-4">
            <span className="text-[0.85rem] text-bone/55">{item.price}</span>
            <Link
              href={`/off-market#ref-${item.slug}`}
              className="nav-link shrink-0 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-gold-light"
            >
              Saber mais
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
