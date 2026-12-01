import { CATEGORIES } from "@/data/categories";
import { SAMPLE_BRANDS } from "@/data/brands";
import { SAMPLE_PRODUCTS } from "@/data/sample-products";
import type {
  Brand,
  CatalogueRepository,
  CategoryWithCount,
  Product,
  ProductFilterParams,
  ProductSortOption,
} from "@/types/catalogue";

/**
 * Pure filtering & sorting utility.
 * Reusable on both Server Components and Client Components, and easily
 * translatable into SQL/Prisma/Supabase query clauses when a backend is added.
 */
export function filterAndSortProducts(
  products: Product[],
  filters: ProductFilterParams = {}
): Product[] {
  const query = filters.query?.trim().toLowerCase() ?? "";
  const category = filters.category?.trim().toLowerCase() ?? "";
  const brand = filters.brand?.trim().toLowerCase() ?? "";
  const sort: ProductSortOption = filters.sort ?? "featured";

  const filtered = products.filter((product) => {
    if (category && product.categorySlug.toLowerCase() !== category) {
      return false;
    }

    if (brand && product.brandSlug.toLowerCase() !== brand) {
      return false;
    }

    if (query) {
      const searchable = [
        product.name,
        product.brand,
        product.category,
        product.sku,
        product.shortDescription,
        product.description,
        ...product.specifications.map((s) => `${s.label} ${s.value}`),
      ]
        .join(" ")
        .toLowerCase();

      if (!searchable.includes(query)) {
        return false;
      }
    }

    return true;
  });

  const sorted = [...filtered];
  switch (sort) {
    case "name-asc":
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case "name-desc":
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case "brand-asc":
      sorted.sort(
        (a, b) => a.brand.localeCompare(b.brand) || a.name.localeCompare(b.name)
      );
      break;
    case "featured":
    default:
      sorted.sort((a, b) => {
        if (a.featured !== b.featured) return a.featured ? -1 : 1;
        return a.name.localeCompare(b.name);
      });
      break;
  }

  return sorted;
}

/**
 * Synchronous helpers over the current sample data source.
 * When migrating to a database, switch callers to `catalogueRepository` async methods.
 */
export function getAllProducts(): Product[] {
  return SAMPLE_PRODUCTS;
}

export function getCategoriesWithCounts(): CategoryWithCount[] {
  const counts = new Map<string, number>();
  for (const product of SAMPLE_PRODUCTS) {
    counts.set(
      product.categorySlug,
      (counts.get(product.categorySlug) ?? 0) + 1
    );
  }

  return [...CATEGORIES]
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map((category) => ({
      ...category,
      productCount: counts.get(category.slug) ?? 0,
    }));
}

export function getFeaturedCategories(limit = 8): CategoryWithCount[] {
  return getCategoriesWithCounts()
    .filter((cat) => cat.featured)
    .slice(0, limit);
}

export function getCategoryBySlug(slug: string): CategoryWithCount | undefined {
  return getCategoriesWithCounts().find((cat) => cat.slug === slug);
}

export function getAllBrands(): Brand[] {
  return SAMPLE_BRANDS;
}

export function getFeaturedBrands(): Brand[] {
  return SAMPLE_BRANDS.filter((brand) => brand.featured);
}

export interface BrandWithCount extends Brand {
  productCount: number;
}

export function getFeaturedBrandsWithCounts(): BrandWithCount[] {
  const counts = new Map<string, number>();
  for (const product of SAMPLE_PRODUCTS) {
    counts.set(product.brandSlug, (counts.get(product.brandSlug) ?? 0) + 1);
  }

  return SAMPLE_BRANDS.filter((brand) => brand.featured).map((brand) => ({
    ...brand,
    productCount: counts.get(brand.slug) ?? 0,
  }));
}

export function getProductBySlug(slug: string): Product | undefined {
  return SAMPLE_PRODUCTS.find((product) => product.slug === slug);
}

export function getFeaturedProducts(limit = 8): Product[] {
  return SAMPLE_PRODUCTS.filter((product) => product.featured).slice(0, limit);
}

export function getProductsByCategorySlug(categorySlug: string): Product[] {
  return SAMPLE_PRODUCTS.filter(
    (product) => product.categorySlug === categorySlug
  );
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = SAMPLE_PRODUCTS.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug
  );
  const sameBrand = SAMPLE_PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.categorySlug !== product.categorySlug &&
      p.brandSlug === product.brandSlug
  );
  const fallback = SAMPLE_PRODUCTS.filter(
    (p) =>
      p.id !== product.id &&
      p.categorySlug !== product.categorySlug &&
      p.brandSlug !== product.brandSlug &&
      p.featured
  );

  return [...sameCategory, ...sameBrand, ...fallback].slice(0, limit);
}

/**
 * Default async repository implementation backed by `SAMPLE_PRODUCTS`.
 * Admin-ready: swap this implementation to connect Supabase, PostgreSQL,
 * MongoDB, or a headless CMS without changing page components.
 */
export const catalogueRepository: CatalogueRepository = {
  async getProducts(filters) {
    return filterAndSortProducts(SAMPLE_PRODUCTS, filters);
  },
  async getProductBySlug(slug) {
    return getProductBySlug(slug);
  },
  async getFeaturedProducts(limit = 8) {
    return getFeaturedProducts(limit);
  },
  async getRelatedProducts(product, limit = 4) {
    return getRelatedProducts(product, limit);
  },
  async getCategories() {
    return getCategoriesWithCounts();
  },
  async getCategoryBySlug(slug) {
    return getCategoryBySlug(slug);
  },
  async getBrands() {
    return getAllBrands();
  },
};
