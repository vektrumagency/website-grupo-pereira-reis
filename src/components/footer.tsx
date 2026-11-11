import { BRAND, PHOTO_CREDITS } from "@/lib/content";
import { Logo } from "./logo";

export function Footer() {
  return (
    <footer className="relative mt-28 flex flex-col items-center justify-between gap-6 border-t border-gold/15 pt-8 sm:flex-row">
      <Logo />
      <span className="text-[0.7rem] uppercase tracking-[0.18em] text-bone/70">
        {BRAND.tagline}
      </span>
      <span className="flex flex-col items-center gap-1 text-[0.72rem] text-bone/55 sm:items-end">
        <span>© {new Date().getFullYear()} APR 360° Capital Group</span>
        <span className="text-[0.62rem] text-bone/40">{PHOTO_CREDITS}</span>
      </span>
    </footer>
  );
}
