"use client";

import { useState, type FormEvent } from "react";
import { CONTACT_AREAS } from "@/lib/content";

type Status = "idle" | "sending" | "sent" | "error";

const FIELD =
  "w-full border-b border-bone/20 bg-transparent py-3 text-sm font-light text-bone placeholder:text-bone/35 focus:border-gold focus:outline-none transition-colors";

export function ContactForm() {
  const [area, setArea] = useState<string>(CONTACT_AREAS[0]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, area }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(json.error ?? "Não foi possível enviar.");
      form.reset();
      setStatus("sent");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Não foi possível enviar.");
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="flex min-h-[380px] flex-col items-start justify-center border border-gold/20 p-10">
        <span className="text-[0.72rem] uppercase tracking-[0.18em] text-gold">
          Mensagem enviada
        </span>
        <p className="mt-5 max-w-sm text-lg font-light leading-relaxed text-bone">
          Obrigado. Entraremos em contacto consigo com a maior brevidade.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="nav-link mt-8 text-[0.72rem] uppercase tracking-[0.18em] text-bone/70 hover:text-bone"
        >
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-8" noValidate={false}>
      <fieldset>
        <legend className="mb-4 text-[0.72rem] uppercase tracking-[0.18em] text-bone/50">
          Assunto
        </legend>
        <div className="flex flex-wrap gap-2">
          {CONTACT_AREAS.map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={area === option}
              onClick={() => setArea(option)}
              className={`border px-4 py-2 text-[0.72rem] uppercase tracking-[0.2em] transition-colors ${
                area === option
                  ? "border-gold bg-gold/15 text-gold-light"
                  : "border-bone/15 text-bone/70 hover:border-bone/40 hover:text-bone"
              }`}
            >
              {option}
            </button>
          ))}
        </div>
      </fieldset>

      <div className="grid gap-8 sm:grid-cols-2">
        <input name="name" required placeholder="Nome" autoComplete="name" className={FIELD} />
        <input name="phone" placeholder="Telefone (opcional)" autoComplete="tel" className={FIELD} />
      </div>
      <input name="email" type="email" required placeholder="Email" autoComplete="email" className={FIELD} />
      <textarea name="message" required rows={4} placeholder="Mensagem" className={`${FIELD} resize-none`} />
      <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={status === "sending"}
          className="border border-gold px-8 py-4 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-gold-light transition-colors hover:bg-gold hover:text-black disabled:opacity-50"
        >
          {status === "sending" ? "A enviar…" : "Enviar mensagem"}
        </button>
        {status === "error" && (
          <p role="alert" className="text-xs text-red-300/90">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}
