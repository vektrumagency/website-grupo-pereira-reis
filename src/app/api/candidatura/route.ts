import {
  RECRUITMENT_AVAILABILITY,
  RECRUITMENT_EXPERIENCE,
  RECRUITMENT_SITUATIONS,
} from "@/lib/content";
import { badRequest, clean, deliver, isEmail, pick, readBody } from "@/lib/forms";

export async function POST(request: Request) {
  const body = await readBody(request);
  if (body === "bot") return Response.json({ ok: true });
  if (!body) return badRequest("Pedido inválido.");

  const fields = {
    name: clean(body.name, 120),
    email: clean(body.email, 200),
    phone: clean(body.phone, 40),
    zone: clean(body.zone, 120),
    situation: pick(body.situation, RECRUITMENT_SITUATIONS, RECRUITMENT_SITUATIONS[1]),
    experience: pick(body.experience, RECRUITMENT_EXPERIENCE, RECRUITMENT_EXPERIENCE[0]),
    availability: pick(body.availability, RECRUITMENT_AVAILABILITY, RECRUITMENT_AVAILABILITY[2]),
    current_role: clean(body.current_role, 160),
    linkedin: clean(body.linkedin, 300),
    message: clean(body.message, 2000),
  };

  if (!fields.name || !isEmail(fields.email) || !fields.phone || !fields.zone) {
    return badRequest("Preencha o nome, um email válido, o telefone e a zona.");
  }
  if (body.consent !== true) {
    return badRequest("Para enviar a candidatura tem de aceitar o tratamento dos dados.");
  }

  return deliver("recrutamento", fields);
}
