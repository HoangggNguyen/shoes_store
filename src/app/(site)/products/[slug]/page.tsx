import { notFound } from "next/navigation";
import ProductCard from "@/components/ProductCard";
import ProductDetailView from "@/components/products/ProductDetailView";
import { catalogService } from "@/server/catalogService";

export const dynamic = "force-dynamic";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await catalogService.getProduct(slug);
  if (!product) notFound();
  const related = (await catalogService.related(slug))?.items ?? [];
  return (
    <>
      <ProductDetailView p={JSON.parse(JSON.stringify(product))} />
      {related.length > 0 && (
        <div className="container">
          <h2 className="section-title">Sản phẩm liên quan</h2>
          <div className="grid">{related.map((r) => <ProductCard key={r.id} p={r} />)}</div>
        </div>
      )}
    </>
  );
}
