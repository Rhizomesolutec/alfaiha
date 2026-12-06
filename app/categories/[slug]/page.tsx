import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ChevronRight, ArrowRight } from "lucide-react";
import {
  getCategoriesWithCounts,
  getCategoryBySlug,
  getProductsByCategorySlug,
} from "@/lib/catalogue";
import { ProductCard } from "@/components/products/ProductCard";
import { CatalogueSkeleton } from "@/components/products/CatalogueSkeleton";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getCategoriesWithCounts().map((category) => ({
    slug: category.slug,
  }));
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {
      title: "Category Not Found",
    };
  }

  return {
    title: category.name,
    description: category.description,
  };
}

function CategoryDetailFallback() {
  return (
    <div className="bg-[#f7f8fa]">
      <div className="border-b border-[#dce2ec] bg-[#ffffff]">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="h-4 w-48 animate-pulse bg-[#edf0f5]" />
        </div>
      </div>
      <section className="border-b border-[#dce2ec] bg-[#ffffff]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-14">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-3 w-36 animate-pulse bg-[#edf0f5]" />
            <div className="h-10 w-72 animate-pulse bg-[#edf0f5]" />
            <div className="h-4 w-full max-w-xl animate-pulse bg-[#edf0f5]" />
            <div className="h-4 w-3/4 max-w-lg animate-pulse bg-[#edf0f5]" />
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full animate-pulse border border-[#dce2ec] bg-[#edf0f5]" />
          </div>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <CatalogueSkeleton />
      </section>
    </div>
  );
}

async function CategoryDetailContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const products = getProductsByCategorySlug(category.slug);
  const allCategories = getCategoriesWithCounts();

  return (
    <div className="bg-[#f7f8fa]">
      {/* Breadcrumb */}
      <div className="border-b border-[#dce2ec] bg-[#ffffff]">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[#4a586e]"
          >
            <Link href="/" className="hover:text-[#0b192c]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/categories" className="hover:text-[#0b192c]">
              Categories
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-[#0b192c]">{category.name}</span>
          </nav>
        </div>
      </div>

      {/* Category Hero */}
      <section className="border-b border-[#dce2ec] bg-[#ffffff]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-14">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d96b27]">
              Material Category · {products.length}{" "}
              {products.length === 1 ? "Product" : "Products"}
            </p>
            <h1 className="mt-2 font-display text-3xl font-medium text-[#0b192c] sm:text-5xl">
              {category.name}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#4a586e] sm:text-base">
              {category.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/products?category=${category.slug}`}
                className="inline-flex items-center gap-2 bg-[#102a4c] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#f7f8fa] transition-colors hover:bg-[#0a1d36]"
              >
                Filter in Catalogue
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/enquiry"
                className="inline-flex items-center gap-2 border border-[#dce2ec] bg-[#f7f8fa] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#0b192c] transition-colors hover:border-[#0b192c]"
              >
                Request Custom Quote
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#dce2ec] bg-[#edf0f5]">
              <Image
                src={category.image}
                alt={category.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Products in Category */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        {products.length === 0 ? (
          <div className="border border-[#dce2ec] bg-[#ffffff] p-12 text-center">
            <h2 className="font-display text-2xl font-medium text-[#0b192c]">
              Catalogue items coming soon
            </h2>
            <p className="mt-2 text-sm text-[#4a586e]">
              Contact our trade desk directly for current {category.name}{" "}
              specifications and supply availability.
            </p>
            <Link
              href="/enquiry"
              className="mt-6 inline-flex items-center gap-2 bg-[#102a4c] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#f7f8fa]"
            >
              Submit Enquiry
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-3 flex items-center justify-between sm:hidden">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#4a586e]">
                {products.length} Products · Slide left →
              </span>
            </div>
            <div className="-mx-4 flex flex-nowrap gap-4 overflow-x-auto px-4 pb-2 snap-x snap-mandatory no-scrollbar sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3">
              {products.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  className="w-[82vw] max-w-[310px] shrink-0 snap-start sm:w-auto sm:max-w-none"
                />
              ))}
            </div>
          </>
        )}
      </section>

      {/* Other Categories Strip */}
      <section className="border-t border-[#dce2ec] bg-[#ffffff]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d96b27]">
            Explore Other Divisions
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {allCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className={`border px-3.5 py-2 text-xs transition-colors ${
                  cat.slug === category.slug
                    ? "border-[#102a4c] bg-[#102a4c] text-[#f7f8fa]"
                    : "border-[#dce2ec] bg-[#f7f8fa] text-[#0b192c] hover:border-[#102a4c]"
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

export default function CategoryDetailPage({ params }: CategoryPageProps) {
  return (
    <Suspense fallback={<CategoryDetailFallback />}>
      <CategoryDetailContent params={params} />
    </Suspense>
  );
}
