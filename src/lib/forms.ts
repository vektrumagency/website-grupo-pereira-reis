// Envio dos formulários do site para o n8n, que manda o email ao André (pelo
// Gmail dele) e, nas candidaturas, grava no CRM de recrutamento.
// Workflow: "André Reis | Site APR 360 | Formulários".

export type FormKind = "contacto" | "off-market" | "recrutamento" | "parceria";

export const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export const isEmail = (value: string) => /^\S+@\S+\.\S+$/.test(value);

/** Escolhe o valor só se estiver na lista; senão devolve o fallback. */
export function pick<T extends string>(value: unknown, options: readonly T[], fallback: T): T {
  return options.includes(value as T) ? (value as T) : fallback;
}

export const badRequest = (error: string) => Response.json({ error }, { status: 400 });

/**
 * Entrega o pedido ao n8n. Devolve a Response que a rota deve responder.
 * Sem N8N_FORMS_WEBHOOK_URL em desenvolvimento, só regista na consola.
 */
export async function deliver(kind: FormKind, fields: Record<string, string>) {
  const url = process.env.N8N_FORMS_WEBHOOK_URL;
  const secret = process.env.N8N_FORMS_SECRET;

  if (!url || !secret) {
    if (process.env.NODE_ENV !== "production") {
      console.log(`[formulário:${kind}] envio desativado (falta N8N_FORMS_WEBHOOK_URL/N8N_FORMS_SECRET)`, fields);
      return Response.json({ ok: true });
    }
    return Response.json({ error: "O formulário ainda não está configurado." }, { status: 503 });
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-apr-secret": secret },
      body: JSON.stringify({ kind, submitted_at: new Date().toISOString(), fields }),
      signal: AbortSignal.timeout(20_000),
    });
    if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  } catch (err) {
    console.error(`[formulário:${kind}] n8n falhou`, err);
    return Response.json(
      { error: "Não foi possível enviar. Tente novamente ou contacte-nos por WhatsApp." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}

/** Lê o JSON do pedido; null se for inválido ou se o honeypot vier preenchido. */
export async function readBody(request: Request): Promise<Record<string, unknown> | "bot" | null> {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return null;
  }
  // Bots preenchem o campo escondido: respondemos ok e não enviamos nada.
  if (clean(body.company, 200)) return "bot";
  return body;
}
