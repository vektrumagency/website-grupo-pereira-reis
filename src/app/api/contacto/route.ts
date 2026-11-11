import { CONTACT_AREAS, OFF_MARKET_AREA } from "@/lib/content";

type Payload = {
  name?: string;
  email?: string;
  phone?: string;
  area?: string;
  message?: string;
  // Só no formulário do off market.
  profile?: string;
  budget?: string;
  reference?: string;
  company?: string; // honeypot: humanos não o veem
};

const clean = (value: unknown, max: number) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);

export async function POST(request: Request) {
  let body: Payload;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Pedido inválido." }, { status: 400 });
  }

  // Bots preenchem o campo escondido; respondemos ok e não enviamos nada.
  if (clean(body.company, 200)) return Response.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const phone = clean(body.phone, 40);
  const message = clean(body.message, 4000);
  const profile = clean(body.profile, 60);
  const budget = clean(body.budget, 80);
  const reference = clean(body.reference, 120);
  const area = [...CONTACT_AREAS, OFF_MARKET_AREA].includes(body.area ?? "")
    ? body.area!
    : "Outro assunto";

  if (!name || !/^\S+@\S+\.\S+$/.test(email) || !message) {
    return Response.json(
      { error: "Preencha o nome, um email válido e a mensagem." },
      { status: 400 },
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;

  if (!apiKey || !to) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contacto] envio desativado (falta RESEND_API_KEY/CONTACT_TO_EMAIL)", {
        name, email, phone, area, message,
      });
      return Response.json({ ok: true });
    }
    return Response.json(
      { error: "O formulário ainda não está configurado." },
      { status: 503 },
    );
  }

  const rows = [
    ["Área", area],
    ["Nome", name],
    ["Email", email],
    ["Telefone", phone || "—"],
    ...(reference ? [["Referência", reference]] : []),
    ...(profile ? [["Perfil", profile]] : []),
    ...(budget ? [["Orçamento", budget]] : []),
  ]
    .map(([k, v]) => `<p><strong>${k}:</strong> ${escape(v)}</p>`)
    .join("");

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.CONTACT_FROM_EMAIL ?? "APR 360° <onboarding@resend.dev>",
      to: [to],
      reply_to: email,
      subject: `[${area}] Novo contacto de ${name}`,
      html: `${rows}<p><strong>Mensagem:</strong></p><p>${escape(message).replace(/\n/g, "<br>")}</p>`,
    }),
  });

  if (!res.ok) {
    console.error("[contacto] Resend falhou", res.status, await res.text());
    return Response.json(
      { error: "Não foi possível enviar. Tente novamente ou use o email." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}
