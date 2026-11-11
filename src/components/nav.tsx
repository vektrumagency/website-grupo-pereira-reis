"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { NAV_LINKS } from "@/lib/content";
import { Logo } from "./logo";
import { EASE } from "./reveal";

export function Nav() {
  return (
    <motion.nav
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.9, ease: EASE }}
      className="absolute inset-x-0 top-0 z-30 flex items-center justify-between px-6 py-6 lg:px-20 lg:py-8"
    >
      <Link href="/" aria-label="Início">
        <Logo />
      </Link>
      <ul className="hidden gap-10 md:flex lg:gap-14">
        {NAV_LINKS.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="nav-link text-[0.75rem] font-medium uppercase tracking-[0.18em] text-bone/70 transition-colors hover:text-bone"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        href="/#contacto"
        className="whitespace-nowrap border border-gold/50 px-4 py-2.5 text-[0.66rem] sm:px-5 sm:text-[0.7rem] font-medium uppercase tracking-[0.18em] text-gold-light transition-colors hover:border-gold hover:bg-gold/10"
      >
        Falar connosco
      </Link>
    </motion.nav>
  );
}
