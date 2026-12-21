"use client";

import { useState } from "react";
import ImageManager from "./ImageManager";
import ProductForm from "./ProductForm";
import VariantManager from "./VariantManager";
import { MAX_IMAGES } from "@/server/imageLimits";

type Size = { id: number; label: string };
type Variant = { id: number; size_id: number; color: string; price: number | null; stock: number; image_url: string | null };
type Image = { id: number; url: string; color: string | null; label: string | null };

const TABS = [["info", "Thông tin"], ["variants", "Biến thể"], ["images", "Hình ảnh"]] as const;
type Tab = (typeof TABS)[number][0];

/** Edit page for one product. All tabs stay mounted so unsaved input is kept when switching. */
export default function ProductEditor({ productId, type = "shoe", sizes, variants, images, thumbnail }: {
  productId: number; type?: "shoe" | "accessory"; sizes: Size[]; variants: Variant[]; images: Image[]; thumbnail: string | null;
}) {
  const [tab, setTab] = useState<Tab>("info");
  const [colors, setColors] = useState(() => [...new Set(variants.map(v => v.color))]);
  const [variantCount, setVariantCount] = useState(variants.length);
  const [imageCount, setImageCount] = useState(images.length);

  const counts: Record<Tab, string | null> = { info: null, variants: String(variantCount), images: `${imageCount}/${MAX_IMAGES}` };
  return (
    <div>
      <div className="adm-tabs" role="tablist">
        {TABS.map(([key, label]) => (
          <button key={key} type="button" role="tab" id={`tab-${key}`} aria-selected={tab === key} aria-controls={`panel-${key}`} className="adm-tab" onClick={() => setTab(key)}>
            {label}{counts[key] && <span className="count">{counts[key]}</span>}
          </button>
        ))}
      </div>
      <div role="tabpanel" id="panel-info" aria-labelledby="tab-info" hidden={tab !== "info"}><ProductForm productId={productId} type={type} /></div>
      <div role="tabpanel" id="panel-variants" aria-labelledby="tab-variants" hidden={tab !== "variants"}>
        <VariantManager productId={productId} sizes={sizes} initial={variants} onChange={list => { setColors([...new Set(list.map(v => v.color))]); setVariantCount(list.length); }} />
      </div>
      <div role="tabpanel" id="panel-images" aria-labelledby="tab-images" hidden={tab !== "images"}>
        <ImageManager productId={productId} initial={images} initialThumbnail={thumbnail} colors={colors} onCountChange={setImageCount} />
      </div>
    </div>
  );
}
