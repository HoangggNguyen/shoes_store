import { catalogService } from "@/server/catalogService";
import { handleError, json } from "@/server/http";
import { contactSchema } from "@/server/query";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const id = await catalogService.createContact(contactSchema.parse(body));
    return json({ id }, 201);
  } catch (e) {
    return handleError(e);
  }
}
