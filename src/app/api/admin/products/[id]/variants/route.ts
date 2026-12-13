import { type NextRequest } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError, notFound } from "@/server/http";
import { adminVariantSchema } from "@/server/query";
import { adminVariantRepository, adminProductRepository } from "@/server/repositories";

export const dynamic = "force-dynamic";

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin(request);
    const { id } = await context.params;
    const productId = parseInt(id, 10);

    const product = await adminProductRepository.findById(productId);
    if (!product) {
      return notFound("Sản phẩm không tìm thấy");
    }

    const variants = await adminVariantRepository.list(productId);
    return json({ variants });
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin(request);
    const { id } = await context.params;
    const productId = parseInt(id, 10);

    const product = await adminProductRepository.findById(productId);
    if (!product) {
      return notFound("Sản phẩm không tìm thấy");
    }

    const body = await request.json();
    const data = adminVariantSchema.parse(body);

    // Check for duplicate variant
    if (await adminVariantRepository.checkDuplicate(productId, data.size_id, data.color)) {
      return json(
        { message: "Biến thể này đã tồn tại", fields: { color: "Size và màu này đã có" } },
        409
      );
    }

    const id_created = await adminVariantRepository.create({
      product_id: productId,
      ...data,
    });

    const variant = await adminVariantRepository.findById(id_created);
    return json(variant, 201);
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
