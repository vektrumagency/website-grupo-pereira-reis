"use client";

import { useState } from "react";
import {
  RECRUITMENT_AVAILABILITY,
  RECRUITMENT_EXPERIENCE,
  RECRUITMENT_SITUATIONS,
} from "@/lib/content";
import { ChoiceGroup, FIELD, Honeypot, SentPanel, SubmitRow, useFormSubmit } from "./form-ui";

export function RecruitmentForm() {
  const { status, error, submit, reset } = useFormSubmit("/api/candidatura");
  const [situation, setSituation] = useState<(typeof RECRUITMENT_SITUATIONS)[number]>(RECRUITMENT_SITUATIONS[0]);
  const [experience, setExperience] = useState<(typeof RECRUITMENT_EXPERIENCE)[number]>(RECRUITMENT_EXPERIENCE[0]);
  const [availability, setAvailability] = useState<(typeof RECRUITMENT_AVAILABILITY)[number]>(RECRUITMENT_AVAILABILITY[0]);
  const [consent, setConsent] = useState(false);

  if (status === "sent") {
    return (
      <SentPanel label="Candidatura recebida" again="Enviar outra candidatura" onAgain={reset}>
        Obrigado. Recebemos a sua candidatura e a nossa equipa entrará em contacto consigo nos próximos dias.
      </SentPanel>
    );
  }

  return (
    <form
      onSubmit={(e) => submit(e, { situation, experience, availability, consent })}
      className="flex flex-col gap-8"
    >
      <ChoiceGroup legend="Situação atual" options={RECRUITMENT_SITUATIONS} value={situation} onChange={setSituation} />

      <div className="grid gap-8 sm:grid-cols-2">
        <input name="name" required placeholder="Nome" autoComplete="name" className={FIELD} />
        <input name="phone" required type="tel" placeholder="Telefone" autoComplete="tel" className={FIELD} />
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        <input name="email" type="email" required placeholder="Email" autoComplete="email" className={FIELD} />
        <input name="zone" required placeholder="Zona onde quer trabalhar" className={FIELD} />
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        <input name="current_role" placeholder="Profissão atual (opcional)" autoComplete="organization-title" className={FIELD} />
        <input name="linkedin" type="url" placeholder="LinkedIn (opcional)" className={FIELD} />
      </div>

      <ChoiceGroup legend="Experiência no imobiliário" options={RECRUITMENT_EXPERIENCE} value={experience} onChange={setExperience} />
      <ChoiceGroup legend="Disponibilidade" options={RECRUITMENT_AVAILABILITY} value={availability} onChange={setAvailability} />

      <textarea
        name="message"
        rows={3}
        placeholder="Porque quer trabalhar no imobiliário? (opcional)"
        className={`${FIELD} resize-none`}
      />
      <Honeypot />

      <label className="flex items-start gap-3 text-[0.8rem] font-light leading-relaxed text-bone/70">
        <input
          type="checkbox"
          required
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          className="mt-1 h-4 w-4 shrink-0 accent-[var(--gold)]"
        />
        <span>
          Autorizo o André Pereira dos Reis a guardar estes dados para avaliar a minha candidatura e
          a contactar-me sobre ela. Posso pedir a eliminação a qualquer momento.
        </span>
      </label>

      <SubmitRow
        sending={status === "sending"}
        label="Enviar candidatura"
        note="Resposta pessoal, sem compromisso."
        error={status === "error" ? error : undefined}
      />
    </form>
  );
}
