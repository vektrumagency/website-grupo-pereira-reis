import { PARTNER_SLOTS, PARTNER_TYPES } from "@/lib/content";
import { badRequest, clean, deliver, isEmail, pick, readBody } from "@/lib/forms";

export async function POST(request: Request) {
  const body = await readBody(request);
  if (body === "bot") return Response.json({ ok: true });
  if (!body) return badRequest("Pedido inválido.");

  const fields = {
    name: clean(body.name, 120),
    organization: clean(body.organization, 160),
    partner_type: pick(body.partner_type, PARTNER_TYPES, "Outra área"),
    email: clean(body.email, 200),
    phone: clean(body.phone, 40),
    website: clean(body.website, 300),
    preferred_slot: pick(body.preferred_slot, PARTNER_SLOTS, "Qualquer altura"),
    message: clean(body.message, 3000),
  };

  if (!fields.name || !fields.organization || !isEmail(fields.email) || !fields.phone) {
    return badRequest("Preencha o nome, a empresa, um email válido e o telefone.");
  }

  return deliver("parceria", fields);
}
