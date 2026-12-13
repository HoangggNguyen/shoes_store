import { type NextRequest } from "next/server";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError, notFound } from "@/server/http";
import { adminCategorySchema } from "@/server/query";
import { adminCategoryRepository } from "@/server/repositories";
import { generateSlug } from "@/server/slug";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  try {
    await requireAdmin(request);
    const categories = await adminCategoryRepository.list();
    return json({ categories });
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
    const data = adminCategorySchema.parse(body);

    // Generate slug if not provided
    let slug = data.slug;
    if (!slug) {
      slug = generateSlug(data.name);
    }

    // Check for unique slug
    if (await adminCategoryRepository.checkSlugExists(slug)) {
      return json({ message: "Slug đã tồn tại", fields: { slug: "Slug này đã được sử dụng" } }, 409);
    }

    const id = await adminCategoryRepository.create({ ...data, slug });
    const category = await adminCategoryRepository.findById(id);

    return json(category, 201);
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
