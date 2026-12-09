"use client";

import { useState, type FormEvent, type ReactNode } from "react";

// Peças partilhadas pelos formulários de candidatura e de parcerias, no mesmo
// registo do contacto e do off market (linha dourada, botões em pílula reta).

export const FIELD =
  "w-full border-b border-bone/20 bg-transparent py-3 text-sm font-light text-bone placeholder:text-bone/35 focus:border-gold focus:outline-none transition-colors";

export type SubmitStatus = "idle" | "sending" | "sent" | "error";

/** Submete o formulário em JSON para `endpoint`, juntando `extra`. */
export function useFormSubmit(endpoint: string) {
  const [status, setStatus] = useState<SubmitStatus>("idle");
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>, extra: Record<string, unknown>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setStatus("sending");
    setError("");
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, ...extra }),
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

  return { status, error, submit, reset: () => setStatus("idle") };
}

export function ChoiceGroup<T extends string>({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string;
  options: readonly T[];
  value: T;
  onChange: (value: T) => void;
}) {
  return (
    <fieldset>
      <legend className="mb-4 text-[0.72rem] uppercase tracking-[0.18em] text-bone/50">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map((option) => (
          <button
            key={option}
            type="button"
            aria-pressed={value === option}
            onClick={() => onChange(option)}
            className={`border px-4 py-2 text-[0.72rem] uppercase tracking-[0.15em] transition-colors ${
              value === option
                ? "border-gold bg-gold/15 text-gold-light"
                : "border-bone/15 text-bone/70 hover:border-bone/40 hover:text-bone"
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function SentPanel({
  label,
  children,
  again,
  onAgain,
}: {
  label: string;
  children: ReactNode;
  again: string;
  onAgain: () => void;
}) {
  return (
    <div className="flex min-h-[380px] flex-col items-start justify-center border border-gold/20 p-10">
      <span className="text-[0.72rem] uppercase tracking-[0.18em] text-gold">{label}</span>
      <p className="mt-5 max-w-sm text-lg font-light leading-relaxed text-bone">{children}</p>
      <button
        type="button"
        onClick={onAgain}
        className="nav-link mt-8 text-[0.72rem] uppercase tracking-[0.18em] text-bone/70 hover:text-bone"
      >
        {again}
      </button>
    </div>
  );
}

export function SubmitRow({
  sending,
  label,
  note,
  error,
}: {
  sending: boolean;
  label: string;
  note?: ReactNode;
  error?: string;
}) {
  return (
    <>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={sending}
          className="border border-gold px-8 py-4 text-[0.72rem] font-medium uppercase tracking-[0.18em] text-gold-light transition-colors hover:bg-gold hover:text-black disabled:opacity-50"
        >
          {sending ? "A enviar…" : label}
        </button>
        {note && <p className="text-[0.75rem] text-bone/70">{note}</p>}
      </div>
      {error && (
        <p role="alert" className="text-xs text-red-300/90">
          {error}
        </p>
      )}
    </>
  );
}

/** Campo escondido que só os bots preenchem. */
export function Honeypot() {
  return <input name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />;
}
