"use client";

import Image from "next/image";
import { motion } from "motion/react";
import { BRAND, HERO_IMAGE, HERO_VIDEO } from "@/lib/content";
import { Eyebrow } from "./eyebrow";
import { EASE } from "./reveal";
import { RingMark } from "./ring-mark";

const LINES = ["Visão global.", "Valor real."];

export function Hero() {
  return (
    <header className="relative flex h-[100svh] min-h-[640px] flex-col justify-end overflow-hidden bg-black">
      {HERO_VIDEO ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          poster={HERO_IMAGE}
          className="photo-tone absolute inset-0 h-full w-full object-cover"
        >
          <source src={HERO_VIDEO} type="video/mp4" />
        </video>
      ) : (
        <Image
          src={HERO_IMAGE}
          alt=""
          fill
          priority
          sizes="100vw"
          className="ken-burns photo-tone object-cover"
        />
      )}
      {/* Véus mais leves desde que as fotos passaram a cores: o escuro fica só
          onde o texto precisa dele (topo para o menu, fundo para o título). */}
      <div className="absolute inset-0 bg-black/15" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-transparent to-black" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent" />
      <div className="absolute inset-y-0 right-0 hidden w-1/2 bg-gradient-to-l from-black/45 to-transparent lg:block" />

      <RingMark className="absolute left-1/2 top-[30%] aspect-square w-[min(68vw,300px)] -translate-x-1/2 -translate-y-1/2 lg:left-auto lg:right-[8%] lg:top-1/2 lg:w-[min(56vh,34vw)] lg:translate-x-0" />

      <div className="relative z-10 px-6 pb-20 lg:px-20 lg:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
        >
          <Eyebrow className="mb-8 text-gold-light">{BRAND.tagline}</Eyebrow>
        </motion.div>
        <h1 className="flex flex-col text-[clamp(2.6rem,8vw,6.5rem)] font-light leading-[1.02] tracking-[-0.01em] text-bone">
          {LINES.map((line, i) => (
            <motion.span
              key={line}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.25 + i * 0.12, ease: EASE }}
              className={i === 1 ? "text-gold-sheen" : undefined}
            >
              {line}
            </motion.span>
          ))}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease: EASE }}
          className="mt-8 max-w-md text-[1rem] font-light leading-[1.8] text-bone/90"
        >
          Projetos e construção, mediação, investimento imobiliário e capital,
          reunidos num só grupo.
        </motion.p>
      </div>

      <motion.div
        className="absolute bottom-0 left-1/2 z-10 h-14 w-px -translate-x-1/2 bg-gradient-to-b from-gold/0 to-gold"
        animate={{ scaleY: [0.3, 1, 0.3], opacity: [0.3, 1, 0.3] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "top" }}
      />
    </header>
  );
}
