import { type NextRequest } from "next/server";
import { z } from "zod";
import { requireAdmin } from "@/server/adminAuth";
import { json, handleError, notFound } from "@/server/http";
import { adminImageSchema } from "@/server/query";
import { adminImageRepository, adminProductRepository } from "@/server/repositories";
import { createImageStorage } from "@/server/storage/ImageStorage";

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

    const images = await adminImageRepository.list(productId);
    return json({ images });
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
    const data = adminImageSchema.parse(body);

    const imageId = await adminImageRepository.create({
      product_id: productId,
      ...data,
    });

    const image = await adminImageRepository.findById(imageId);
    return json(image, 201);
  } catch (e) {
    if (e instanceof Error && e.message.includes("401")) {
      return json({ message: "Unauthorized" }, 401);
    }
    return handleError(e);
  }
}
