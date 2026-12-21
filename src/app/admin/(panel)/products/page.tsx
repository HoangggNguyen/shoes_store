import AdminProductList from "@/components/admin/AdminProductList";

export default async function AdminProductsPage({ searchParams }: { searchParams: Promise<{ type?: string }> }) {
  const { type } = await searchParams;
  const kind = type === "accessory" ? "accessory" : "shoe";
  // key resets filters and paging when switching between the two menus.
  return <AdminProductList key={kind} type={kind} />;
}
