"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { EASE } from "./reveal";

// A roda à volta do logótipo (pedido do André a 06/11, a partir da roda da
// página do Vektrum Brain). Três anéis dourados desenham-se ao abrir a página,
// giram devagar em sentidos opostos e o scroll soma-lhes uma volta. O "360°"
// do nome é o círculo; "APR" fica no centro.
const RINGS = [
  { r: 118, width: 1, dash: undefined, spin: "ring-spin", delay: 0.2 },
  { r: 150, width: 1, dash: "2 9", spin: "ring-spin-reverse", delay: 0.45 },
  { r: 186, width: 0.75, dash: undefined, spin: "ring-spin", delay: 0.7 },
] as const;

// Quatro marcas no anel exterior: as quatro áreas do grupo.
const TICKS = [0, 90, 180, 270];

export function RingMark({ className = "" }: { className?: string }) {
  const reduce = useReducedMotion();
  const { scrollY } = useScroll();
  const turn = useTransform(scrollY, [0, 1200], [0, reduce ? 0 : 120]);

  return (
    <div className={`pointer-events-none select-none ${className}`} aria-hidden>
      {/* Sombra suave no centro para o dourado se ler sobre o céu da foto. */}
      <div className="absolute inset-[22%] rounded-full bg-black/45 blur-2xl" />
      <motion.svg viewBox="0 0 400 400" className="h-full w-full overflow-visible" style={{ rotate: turn }}>
        {RINGS.map((ring) => (
          <g key={ring.r} className={ring.spin}>
            <motion.circle
              cx="200"
              cy="200"
              r={ring.r}
              fill="none"
              stroke="var(--gold)"
              strokeWidth={ring.width}
              strokeDasharray={ring.dash}
              strokeOpacity={ring.dash ? 0.9 : 0.55}
              vectorEffect="non-scaling-stroke"
              initial={reduce ? false : { pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.2, delay: ring.delay, ease: EASE }}
            />
          </g>
        ))}
        <g className="ring-spin">
          {TICKS.map((deg, i) => (
            <motion.circle
              key={deg}
              cx={200 + 186 * Math.cos((deg * Math.PI) / 180)}
              cy={200 + 186 * Math.sin((deg * Math.PI) / 180)}
              r="3.5"
              fill="var(--gold-light)"
              initial={reduce ? false : { scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8, delay: 1.6 + i * 0.12, ease: EASE }}
            />
          ))}
        </g>
      </motion.svg>

      {/* O centro não roda: o nome tem de se ler sempre. */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center"
        initial={reduce ? false : { opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, delay: 0.9, ease: EASE }}
      >
        <span className="text-[clamp(2rem,4.4vw,3.6rem)] font-light tracking-[0.18em] text-gold">APR</span>
        <span className="mt-1 text-[clamp(0.8rem,1.3vw,1.05rem)] font-light tracking-[0.4em] text-gold-light">
          360°
        </span>
      </motion.div>
    </div>
  );
}
