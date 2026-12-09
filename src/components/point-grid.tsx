import { Reveal } from "./reveal";

/** Lista numerada de argumentos (porquê a iad, porquê ser parceiro). */
export function PointGrid({ points }: { points: { title: string; text: string }[] }) {
  return (
    <div
      className={`grid gap-px border-y border-gold/15 sm:grid-cols-2 ${
        points.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"
      }`}
    >
      {points.map((point, i) => (
        <Reveal key={point.title} delay={i * 0.08} className="py-10 sm:pr-10">
          <span className="text-[0.72rem] font-medium tracking-[0.18em] text-gold">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-5 text-[1.15rem] font-light leading-snug text-bone">{point.title}</h3>
          <p className="mt-4 text-sm font-light leading-[1.8] text-bone/70">{point.text}</p>
        </Reveal>
      ))}
    </div>
  );
}
