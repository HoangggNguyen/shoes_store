export interface BrandRef { id: number; name: string; slug: string; logoUrl: string | null }
export interface Category { id: number; name: string; slug: string }
export interface Size { label: string; eu: number; us: number; cm: number }

export interface ProductSummary {
  id: number;
  slug: string;
  name: string;
  brand: BrandRef;
  price: number;
  regularPrice: number;
  originalPrice: number | null;
  thumbnailUrl: string;
  availableSizes: string[];
  totalStock: number;
  condition: "NEW" | "S" | "A" | "B" | "C";
  conditionLabel: string;
  inventoryType: "new100" | "used";
  isNewArrival: boolean;
  isAuthenticated: boolean;
  authId: string | null;
  productCode: string | null;
}

export interface ProductPage { items: ProductSummary[]; total: number; page: number; limit: number; totalPages: number }

export interface Variant { id: number; size: Size; color: string; price: number; regularPrice: number; stock: number; imageUrl: string | null }

export interface ProductDetail extends ProductSummary {
  category: Category | null;
  categories: Category[];
  gender: string;
  shortDescription: string | null;
  description: string;
  verifiedDate: string | null;
  totalAuthScore: number;
  ratingAverage: number;
  ratingCount: number;
  images: string[];
  colorGalleries: { color: string; images: string[] }[];
  variants: Variant[];
}

export interface Filters {
  brands: BrandRef[];
  categories: Category[];
  sizes: Size[];
  conditions: { code: string; label: string }[];
  genders: { code: string; label: string }[];
}

export interface Banner { id: number; title: string; imageUrl: string; linkUrl: string | null }
export interface HomeResponse { banners: Banner[]; brands: BrandRef[]; featured: ProductSummary[] }

export interface SiteSettings {
  siteName: string;
  logoUrl: string | null;
  hotline: string;
  email: string;
  address: string;
  openHours: string;
  mapUrl: string | null;
  socialLinks: { facebook: string; instagram: string; tiktok: string };
  footerText: string;
  shippingPolicy: string;
  returnPolicy: string;
}
