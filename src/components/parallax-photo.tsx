"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { EASE } from "./reveal";

// Foto que entra com um reveal e desliza devagar dentro da moldura ao fazer
// scroll. `depth` controla a amplitude (em %) do parallax.
export function ParallaxPhoto({
  src,
  alt,
  caption,
  sizes,
  className = "",
  depth = 8,
  priority,
}: {
  src: string;
  alt: string;
  caption?: string;
  sizes: string;
  className?: string;
  depth?: number;
  priority?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [`-${depth}%`, `${depth}%`]);

  return (
    <motion.figure
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1.1, ease: EASE }}
      className={className}
    >
      <div ref={ref} className="group relative h-full w-full overflow-hidden bg-bone/5">
        <motion.div style={{ y }} className="absolute -inset-y-[10%] inset-x-0">
          <Image
            src={src}
            alt={alt}
            fill
            sizes={sizes}
            priority={priority}
            className="photo-tone object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
          />
        </motion.div>
        <div className="pointer-events-none absolute inset-3 border border-gold/0 transition-colors duration-700 group-hover:border-gold/40" />
      </div>
      {caption && (
        <figcaption className="mt-3 text-[0.7rem] uppercase tracking-[0.18em] text-bone/70">
          {caption}
        </figcaption>
      )}
    </motion.figure>
  );
}
