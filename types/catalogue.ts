export type AvailabilityStatus =
  | "Available to Order"
  | "Inquire for Availability"
  | "Project Supply";

export interface ProductSpecification {
  label: string;
  value: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  skuSuffix: string;
  finish?: string;
  size?: string;
  priceOverride?: number | null;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  brandSlug: string;
  category: string;
  categorySlug: string;
  sku: string;
  shortDescription: string;
  description: string;
  images: string[];
  specifications: ProductSpecification[];
  variants: ProductVariant[];
  /** Optional unit price in USD/AED or null when quoted on request */
  price: number | null;
  /** Display label such as "Request Price" or formatted unit guidance */
  priceLabel: string;
  featured: boolean;
  availability: AvailabilityStatus;
  unit?: string;
  /** Clearly flags demonstration catalogue records until real inventory is connected */
  isSampleData: boolean;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  image: string;
  featured: boolean;
  displayOrder: number;
}

export interface CategoryWithCount extends Category {
  productCount: number;
}

export interface Brand {
  id: string;
  name: string;
  slug: string;
  specialty: string;
  origin: string;
  featured: boolean;
  isSampleData: boolean;
}

export interface EnquiryCartItem {
  key: string; // `${productId}::${variantId ?? 'default'}`
  productId: string;
  slug: string;
  name: string;
  brand: string;
  category: string;
  sku: string;
  image: string;
  variantLabel?: string;
  priceLabel: string;
  quantity: number;
  unit?: string;
}

export interface QuotationCustomerDetails {
  customerName: string;
  phone: string;
  email?: string;
  companyName?: string;
  location: string;
  requirements?: string;
}

export interface QuotationRequestPayload {
  referenceId: string;
  submittedAt: string;
  customer: QuotationCustomerDetails;
  items: EnquiryCartItem[];
  source: "alfaiha-web-catalogue";
}

export interface QuotationSubmissionResult {
  status: "prepared_locally" | "submitted_to_api";
  referenceId: string;
  submittedAt: string;
  whatsappUrl: string;
  summaryText: string;
  message: string;
}

export type ProductSortOption =
  | "featured"
  | "name-asc"
  | "name-desc"
  | "brand-asc";

export interface ProductFilterParams {
  query?: string;
  category?: string;
  brand?: string;
  sort?: ProductSortOption;
}

/**
 * Admin-ready repository contract.
 * Replace the static implementation in `lib/catalogue.ts` with a database-backed
 * adapter (Supabase, PostgreSQL/Prisma, MongoDB, or REST API) without modifying
 * any page or UI component.
 */
export interface CatalogueRepository {
  getProducts(filters?: ProductFilterParams): Promise<Product[]>;
  getProductBySlug(slug: string): Promise<Product | undefined>;
  getFeaturedProducts(limit?: number): Promise<Product[]>;
  getRelatedProducts(product: Product, limit?: number): Promise<Product[]>;
  getCategories(): Promise<CategoryWithCount[]>;
  getCategoryBySlug(slug: string): Promise<CategoryWithCount | undefined>;
  getBrands(): Promise<Brand[]>;
}
