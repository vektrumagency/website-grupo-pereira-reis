"use client";

import { useState } from "react";
import { PARTNER_SLOTS, PARTNER_TYPES } from "@/lib/content";
import { ChoiceGroup, FIELD, Honeypot, SentPanel, SubmitRow, useFormSubmit } from "./form-ui";

/** Pedido de reunião, usado enquanto não há marcação direta na agenda do André. */
export function PartnerForm() {
  const { status, error, submit, reset } = useFormSubmit("/api/parceria");
  const [partnerType, setPartnerType] = useState<(typeof PARTNER_TYPES)[number]>(PARTNER_TYPES[0]);
  const [slot, setSlot] = useState<(typeof PARTNER_SLOTS)[number]>(PARTNER_SLOTS[3]);

  if (status === "sent") {
    return (
      <SentPanel label="Pedido recebido" again="Enviar outro pedido" onAgain={reset}>
        Obrigado. O André responde para combinar o dia e a hora da reunião.
      </SentPanel>
    );
  }

  return (
    <form
      onSubmit={(e) => submit(e, { partner_type: partnerType, preferred_slot: slot })}
      className="flex flex-col gap-8"
    >
      <ChoiceGroup legend="Área" options={PARTNER_TYPES} value={partnerType} onChange={setPartnerType} />

      <div className="grid gap-8 sm:grid-cols-2">
        <input name="name" required placeholder="Nome" autoComplete="name" className={FIELD} />
        <input name="organization" required placeholder="Empresa" autoComplete="organization" className={FIELD} />
      </div>
      <div className="grid gap-8 sm:grid-cols-2">
        <input name="email" type="email" required placeholder="Email" autoComplete="email" className={FIELD} />
        <input name="phone" required type="tel" placeholder="Telefone" autoComplete="tel" className={FIELD} />
      </div>
      <input name="website" type="url" placeholder="Website (opcional)" autoComplete="url" className={FIELD} />

      <ChoiceGroup legend="Melhor altura para a reunião" options={PARTNER_SLOTS} value={slot} onChange={setSlot} />

      <textarea
        name="message"
        rows={3}
        placeholder="Em que tipo de operações trabalham? (opcional)"
        className={`${FIELD} resize-none`}
      />
      <Honeypot />

      <SubmitRow
        sending={status === "sending"}
        label="Pedir reunião"
        note="Reunião de 30 minutos, presencial ou por vídeo."
        error={status === "error" ? error : undefined}
      />
    </form>
  );
}
