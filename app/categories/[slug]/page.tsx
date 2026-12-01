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
    <div className="bg-[#f8f6f1]">
      <div className="border-b border-[#e2ddd3] bg-[#ffffff]">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="h-4 w-48 animate-pulse bg-[#efece4]" />
        </div>
      </div>
      <section className="border-b border-[#e2ddd3] bg-[#ffffff]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-14">
          <div className="space-y-4 lg:col-span-7">
            <div className="h-3 w-36 animate-pulse bg-[#efece4]" />
            <div className="h-10 w-72 animate-pulse bg-[#efece4]" />
            <div className="h-4 w-full max-w-xl animate-pulse bg-[#efece4]" />
            <div className="h-4 w-3/4 max-w-lg animate-pulse bg-[#efece4]" />
          </div>
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] w-full animate-pulse border border-[#e2ddd3] bg-[#efece4]" />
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
    <div className="bg-[#f8f6f1]">
      {/* Breadcrumb */}
      <div className="border-b border-[#e2ddd3] bg-[#ffffff]">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs text-[#555650]"
          >
            <Link href="/" className="hover:text-[#1a1b18]">
              Home
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <Link href="/categories" className="hover:text-[#1a1b18]">
              Categories
            </Link>
            <ChevronRight className="h-3.5 w-3.5" />
            <span className="font-medium text-[#1a1b18]">{category.name}</span>
          </nav>
        </div>
      </div>

      {/* Category Hero */}
      <section className="border-b border-[#e2ddd3] bg-[#ffffff]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-12 sm:px-6 lg:grid-cols-12 lg:py-14">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9b7e58]">
              Material Category · {products.length}{" "}
              {products.length === 1 ? "Product" : "Products"}
            </p>
            <h1 className="mt-2 font-display text-3xl font-medium text-[#1a1b18] sm:text-5xl">
              {category.name}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#555650] sm:text-base">
              {category.description}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href={`/products?category=${category.slug}`}
                className="inline-flex items-center gap-2 bg-[#1d3b2d] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#f8f6f1] transition-colors hover:bg-[#142b20]"
              >
                Filter in Catalogue
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/enquiry"
                className="inline-flex items-center gap-2 border border-[#e2ddd3] bg-[#f8f6f1] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#1a1b18] transition-colors hover:border-[#1a1b18]"
              >
                Request Custom Quote
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden border border-[#e2ddd3] bg-[#efece4]">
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
          <div className="border border-[#e2ddd3] bg-[#ffffff] p-12 text-center">
            <h2 className="font-display text-2xl font-medium text-[#1a1b18]">
              Catalogue items coming soon
            </h2>
            <p className="mt-2 text-sm text-[#555650]">
              Contact our trade desk directly for current {category.name}{" "}
              specifications and supply availability.
            </p>
            <Link
              href="/enquiry"
              className="mt-6 inline-flex items-center gap-2 bg-[#1d3b2d] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-[#f8f6f1]"
            >
              Submit Enquiry
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-3 flex items-center justify-between sm:hidden">
              <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#555650]">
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
      <section className="border-t border-[#e2ddd3] bg-[#ffffff]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9b7e58]">
            Explore Other Divisions
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {allCategories.map((cat) => (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className={`border px-3.5 py-2 text-xs transition-colors ${
                  cat.slug === category.slug
                    ? "border-[#1d3b2d] bg-[#1d3b2d] text-[#f8f6f1]"
                    : "border-[#e2ddd3] bg-[#f8f6f1] text-[#1a1b18] hover:border-[#1d3b2d]"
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
