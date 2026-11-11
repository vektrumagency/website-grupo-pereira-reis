"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ACTIVE_SEARCHES,
  OFF_MARKET,
  OFF_MARKET_AREA,
  OFF_MARKET_PROFILES,
} from "@/lib/content";

type Mode = "procura" | "proposta";
type Status = "idle" | "sending" | "sent" | "error";

const FIELD =
  "w-full border-b border-bone/20 bg-transparent py-3 text-sm font-light text-bone placeholder:text-bone/35 focus:border-gold focus:outline-none transition-colors";

// Lê o pedido a partir do hash: #ref-<slug> vem de um cartão, #propor-<n> de
// uma procura ativa. Assim os links funcionam da home sem estado partilhado.
function fromHash(hash: string): { mode: Mode; reference: string } | null {
  const ref = hash.match(/^#ref-(.+)$/);
  if (ref) {
    const item = OFF_MARKET.find((o) => o.slug === ref[1]);
    if (item) return { mode: "procura", reference: `${item.name} (${item.kind}, ${item.zone})` };
  }
  const offer = hash.match(/^#propor-(\d+)$/);
  if (offer) {
    const search = ACTIVE_SEARCHES[Number(offer[1])];
    if (search) return { mode: "proposta", reference: `Procura: ${search.kind}, ${search.zone}, ${search.budget}` };
  }
  return null;
}

export function OffMarketForm() {
  const [mode, setMode] = useState<Mode>("procura");
  const [reference, setReference] = useState("");
  const [profile, setProfile] = useState<string>(OFF_MARKET_PROFILES[0]);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");
  const anchor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function sync() {
      const next = fromHash(window.location.hash);
      if (!next) return;
      setMode(next.mode);
      setReference(next.reference);
      if (next.mode === "proposta") setProfile("Proprietário");
      setStatus("idle");
      anchor.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const intent = mode === "procura" ? "Pedido de informação" : "Proposta de imóvel";
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/contacto", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          area: OFF_MARKET_AREA,
          profile,
          reference: reference || intent,
          message: `[${intent}]\n${data.message ?? ""}`,
        }),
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

  return (
    <div ref={anchor} className="scroll-mt-28">
      {status === "sent" ? (
        <div className="flex min-h-[380px] flex-col items-start justify-center border border-gold/20 p-10">
          <span className="text-[0.72rem] uppercase tracking-[0.18em] text-gold">Pedido recebido</span>
          <p className="mt-5 max-w-sm text-lg font-light leading-relaxed text-bone">
            Obrigado. O André responde pessoalmente, com toda a discrição.
          </p>
          <button
            type="button"
            onClick={() => setStatus("idle")}
            className="nav-link mt-8 text-[0.72rem] uppercase tracking-[0.18em] text-bone/70 hover:text-bone"
          >
            Enviar outro pedido
          </button>
        </div>
      ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-8">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Tipo de pedido">
            {(
              [
                ["procura", "Procuro um imóvel"],
                ["proposta", "Tenho um imóvel"],
              ] as const
            ).map(([value, label]) => (
              <button
                key={value}
                type="button"
                aria-pressed={mode === value}
                onClick={() => {
                  setMode(value);
                  setReference("");
                }}
                className={`border px-5 py-2.5 text-[0.72rem] uppercase tracking-[0.15em] transition-colors ${
                  mode === value
                    ? "border-gold bg-gold/15 text-gold-light"
                    : "border-bone/15 text-bone/70 hover:border-bone/40 hover:text-bone"
                }`}
              >
                {label}
              </button>
            ))}
          </div>

          {reference && (
            <div className="flex items-center justify-between gap-4 border-l border-gold pl-4">
              <p className="text-[0.9rem] font-light text-bone/80">{reference}</p>
              <button
                type="button"
                onClick={() => setReference("")}
                className="text-[0.7rem] uppercase tracking-[0.18em] text-bone/70 hover:text-bone"
              >
                Limpar
              </button>
            </div>
          )}

          <fieldset>
            <legend className="mb-4 text-[0.72rem] uppercase tracking-[0.18em] text-bone/50">Perfil</legend>
            <div className="flex flex-wrap gap-2">
              {OFF_MARKET_PROFILES.map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={profile === option}
                  onClick={() => setProfile(option)}
                  className={`border px-4 py-2 text-[0.72rem] uppercase tracking-[0.2em] transition-colors ${
                    profile === option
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
          <div className="grid gap-8 sm:grid-cols-2">
            <input name="email" type="email" required placeholder="Email" autoComplete="email" className={FIELD} />
            <input
              name="budget"
              placeholder={mode === "procura" ? "Orçamento indicativo" : "Valor pretendido (opcional)"}
              className={FIELD}
            />
          </div>
          <textarea
            name="message"
            required
            rows={4}
            placeholder={
              mode === "procura"
                ? "O que procura: tipo de imóvel, zona, prazo"
                : "O imóvel: tipo, zona, área, estado"
            }
            className={`${FIELD} resize-none`}
          />
          <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
            <button
              type="submit"
              disabled={status === "sending"}
              className="border border-gold px-8 py-4 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-gold-light transition-colors hover:bg-gold hover:text-black disabled:opacity-50"
            >
              {status === "sending" ? "A enviar…" : mode === "procura" ? "Pedir informação" : "Enviar proposta"}
            </button>
            <p className="text-[0.75rem] text-bone/70">Pedidos tratados com total confidencialidade.</p>
          </div>
          {status === "error" && (
            <p role="alert" className="text-xs text-red-300/90">
              {error}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
