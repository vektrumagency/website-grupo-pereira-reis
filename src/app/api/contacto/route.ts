import { CONTACT_AREAS, OFF_MARKET_AREA } from "@/lib/content";
import { badRequest, clean, deliver, isEmail, pick, readBody } from "@/lib/forms";

const AREAS = [...CONTACT_AREAS, OFF_MARKET_AREA, "Outro assunto"] as const;

export async function POST(request: Request) {
  const body = await readBody(request);
  if (body === "bot") return Response.json({ ok: true });
  if (!body) return badRequest("Pedido inválido.");

  const fields = {
    area: pick(body.area, AREAS, "Outro assunto"),
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 40),
    message: clean(body.message, 4000),
    // Só no formulário do off market.
    profile: clean(body.profile, 60),
    budget: clean(body.budget, 80),
    reference: clean(body.reference, 160),
  };

  if (!fields.name || !isEmail(fields.email) || !fields.message) {
    return badRequest("Preencha o nome, um email válido e a mensagem.");
  }

  return deliver(fields.area === OFF_MARKET_AREA ? "off-market" : "contacto", fields);
}
