import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError, notFound } from "@/server/http";
import { adminBrandSchema } from "@/server/query";
import { adminBrandRepository } from "@/server/repositories";
import { generateSlug } from "@/server/slug";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await requireAdmin(request);
    const brands = await adminBrandRepository.list();
    return json({ brands });
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin(request);
    const body = await request.json();
    const data = adminBrandSchema.parse(body);

    // Generate slug if not provided
    let slug = data.slug;
    if (!slug) {
      slug = generateSlug(data.name);
    }

    // Check for unique slug
    if (await adminBrandRepository.checkSlugExists(slug)) {
      return json({ message: "Slug đã tồn tại", fields: { slug: "Slug này đã được sử dụng" } }, 409);
    }

    const id = await adminBrandRepository.create({ ...data, slug });
    const brand = await adminBrandRepository.findById(id);

    return json(brand, 201);
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
