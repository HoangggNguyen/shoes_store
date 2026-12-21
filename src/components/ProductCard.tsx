import Link from "next/link";
import { formatVnd } from "@/lib/api";
import type { ProductSummary } from "@/lib/types";

export default function ProductCard({ p }: { p: ProductSummary }) {
  const soldOut = p.totalStock === 0;
  return (
    <Link href={`/products/${p.slug}`} className="pcard">
      <div className="img"><img src={p.thumbnailUrl} alt={p.name} loading="lazy" /></div>
      {soldOut ? <span className="badge sold">Hết hàng</span> : p.isNewArrival && <span className="badge">Mới về</span>}
      <div className="body">
        <div className="name">{p.name}</div>
        <div className="price">
          {formatVnd(p.price)}
          {p.regularPrice > p.price ? <><s>{formatVnd(p.regularPrice)}</s> <span>-{Math.round((1 - p.price / p.regularPrice) * 100)}%</span></> :
            p.originalPrice && p.originalPrice > p.price && <><s>{formatVnd(p.originalPrice)}</s> <span>-{Math.round((1 - p.price / p.originalPrice) * 100)}%</span></>}
        </div>
        <div className="meta">
          {p.isAccessory
            ? (p.availableSizes.length > 0 ? `Size ${p.availableSizes.slice(0, 4).join(", ")}` : "Phụ kiện")
            : <>{p.conditionLabel}{p.availableSizes.length > 0 && ` · Size ${p.availableSizes.slice(0, 4).join(", ")}`}</>}
        </div>
      </div>
    </Link>
  );
}
