"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { NAV_LINKS } from "@/lib/content";
import { Logo } from "./logo";
import { EASE } from "./reveal";

export function Nav() {
  const [open, setOpen] = useState(false);

  // Sem scroll por baixo do menu aberto; Esc fecha.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
        className="absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-8 px-6 py-6 lg:px-20 lg:py-8"
      >
        <Link href="/" aria-label="Início" className="shrink-0">
          <Logo />
        </Link>
        <ul className="hidden gap-10 xl:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="nav-link whitespace-nowrap text-[0.75rem] font-medium uppercase tracking-[0.18em] text-bone/70 transition-colors hover:text-bone"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-6">
          <Link
            href="/#contacto"
            className="hidden whitespace-nowrap border border-gold/50 px-5 py-2.5 text-[0.7rem] sm:inline-block font-medium uppercase tracking-[0.18em] text-gold-light transition-colors hover:border-gold hover:bg-gold/10"
          >
            Falar connosco
          </Link>
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-expanded={open}
            aria-controls="menu"
            className="nav-link text-[0.7rem] font-medium uppercase tracking-[0.18em] text-bone/80 hover:text-bone xl:hidden"
          >
            Menu
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: EASE }}
            className="fixed inset-0 z-50 flex flex-col bg-black px-6 py-6 text-bone lg:px-20 lg:py-8"
          >
            <div className="flex items-center justify-between">
              <Logo />
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="nav-link text-[0.7rem] font-medium uppercase tracking-[0.18em] text-bone/80 hover:text-bone"
              >
                Fechar
              </button>
            </div>
            <ul className="mt-16 flex flex-col border-t border-gold/15">
              {NAV_LINKS.map((link, i) => (
                <motion.li
                  key={link.href}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.05 * i, ease: EASE }}
                  className="border-b border-gold/15"
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline justify-between py-5 text-[1.6rem] font-light transition-colors hover:text-gold-light"
                  >
                    {link.label}
                    <span className="text-[0.72rem] tracking-[0.18em] text-gold">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </Link>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
