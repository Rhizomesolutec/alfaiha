import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import {
  getAllProducts,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/catalogue";
import { ProductDetailView } from "@/components/products/ProductDetailView";
import { ProductCard } from "@/components/products/ProductCard";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getAllProducts().map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    return {
      title: "Product Not Found",
    };
  }

  return {
    title: `${product.name} — ${product.brand}`,
    description: product.shortDescription,
  };
}

function ProductDetailFallback() {
  return (
    <div className="bg-[#f7f8fa]">
      <div className="border-b border-[#dce2ec] bg-[#ffffff]">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="h-4 w-64 animate-pulse bg-[#edf0f5]" />
        </div>
      </div>
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="aspect-[4/3] w-full animate-pulse border border-[#dce2ec] bg-[#edf0f5] lg:col-span-6" />
          <div className="space-y-4 lg:col-span-6">
            <div className="h-5 w-40 animate-pulse bg-[#edf0f5]" />
            <div className="h-10 w-5/6 animate-pulse bg-[#edf0f5]" />
            <div className="h-4 w-2/3 animate-pulse bg-[#edf0f5]" />
            <div className="h-24 w-full animate-pulse bg-[#edf0f5]" />
            <div className="h-12 w-full animate-pulse bg-[#edf0f5]" />
          </div>
        </div>
      </section>
    </div>
  );
}

async function ProductDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = getRelatedProducts(product, 4);

  return (
    <div className="bg-[#f7f8fa]">
      {/* Breadcrumb Bar */}
      <div className="border-b border-[#dce2ec] bg-[#ffffff]">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs text-[#4a586e]"
          >
            <Link href="/" className="hover:text-[#0b192c]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/products" className="hover:text-[#0b192c]">
              Products
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link
              href={`/categories/${product.categorySlug}`}
              className="hover:text-[#0b192c]"
            >
              {product.category}
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="truncate font-medium text-[#0b192c]">
              {product.name}
            </span>
          </nav>
        </div>
      </div>

      {/* Main Product Detail */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:py-14">
        <ProductDetailView product={product} />
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="border-t border-[#dce2ec] bg-[#ffffff]">
          <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
            <div className="flex items-end justify-between border-b border-[#dce2ec] pb-5">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d96b27]">
                  Complementary Materials
                </p>
                <h2 className="mt-1.5 font-display text-2xl font-medium text-[#0b192c] sm:text-3xl">
                  Related Products
                </h2>
              </div>
              <Link
                href={`/categories/${product.categorySlug}`}
                className="text-xs font-medium uppercase tracking-[0.14em] text-[#102a4c] hover:underline"
              >
                More in {product.category} →
              </Link>
            </div>

            <div className="-mx-4 mt-7 flex flex-nowrap gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory no-scrollbar sm:mx-0 sm:mt-8 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4">
              {relatedProducts.map((related) => (
                <ProductCard
                  key={related.id}
                  product={related}
                  className="w-[80vw] max-w-[300px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

export default function ProductDetailPage({ params }: ProductPageProps) {
  return (
    <Suspense fallback={<ProductDetailFallback />}>
      <ProductDetailContent params={params} />
    </Suspense>
  );
}
