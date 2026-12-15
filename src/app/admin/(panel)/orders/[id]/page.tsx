import { notFound } from "next/navigation";
import OrderDetail from "@/components/admin/OrderDetail";

export default async function AdminOrderPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id);
  if (!Number.isSafeInteger(id) || id < 1) notFound();
  return <OrderDetail id={id} />;
}
