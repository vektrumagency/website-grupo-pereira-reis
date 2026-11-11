import { CONTACT } from "@/lib/content";
import { ContactForm } from "./contact-form";
import { Eyebrow } from "./eyebrow";
import { Footer } from "./footer";
import { Reveal } from "./reveal";

export function Contact() {
  return (
    <section
      id="contacto"
      className="relative overflow-hidden bg-black px-6 pt-24 pb-10 text-bone lg:px-20 lg:pt-36"
    >
      <div className="pointer-events-none absolute -top-1/2 -left-1/4 h-[900px] w-[900px] rounded-full border border-gold/10" />

      <div className="relative grid gap-16 lg:grid-cols-[1fr_1.2fr] lg:gap-24">
        <Reveal>
          <Eyebrow className="mb-8 text-gold">Contacto</Eyebrow>
          <h2 className="max-w-md text-[clamp(2rem,5vw,3.6rem)] font-light leading-[1.1]">
            Vamos falar sobre o{" "}
            <span className="text-gold-sheen">seu próximo projeto.</span>
          </h2>
          <div className="mt-12 flex flex-col gap-4 text-sm font-light tracking-[0.1em] text-bone/80">
            <a href={`mailto:${CONTACT.email}`} className="nav-link w-fit hover:text-gold-light">
              {CONTACT.email}
            </a>
            <a href={CONTACT.phoneHref} className="nav-link w-fit hover:text-gold-light">
              {CONTACT.phone}
            </a>
          </div>
          <p className="mt-6 text-[0.75rem] text-bone/30">
            (contactos de exemplo, a substituir pelos definitivos)
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>
      </div>

      <Footer />
    </section>
  );
}
