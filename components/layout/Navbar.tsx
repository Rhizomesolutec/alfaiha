"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, usePathname } from "next/navigation";
import {
  Search,
  ClipboardList,
  Menu,
  X,
  ChevronDown,
  ArrowUpRight,
} from "lucide-react";
import { AlfaihaLogo } from "@/components/ui/AlfaihaLogo";
import { useEnquiryCart } from "@/components/enquiry/EnquiryProvider";
import type { CategoryWithCount } from "@/types/catalogue";

interface NavbarProps {
  categories: CategoryWithCount[];
}

export function Navbar({ categories }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { totalItems, isHydrated, openDrawer } = useEnquiryCart();

  const [searchQuery, setSearchQuery] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const isHomePage = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  // Transparent luxury mode when on Home Page at top (and mobile menu closed)
  const isTransparentHeroMode = isHomePage && !isScrolled && !mobileOpen;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    setMobileOpen(false);
    if (trimmed) {
      router.push(`/products?q=${encodeURIComponent(trimmed)}`);
    } else {
      router.push("/products");
    }
  };

  const navLinks = [
    { href: "/products", label: "Products" },
    { href: "/categories", label: "Categories" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header
      className={`${
        isHomePage ? "fixed top-0 inset-x-0" : "sticky top-0"
      } z-40 transition-all duration-300 ease-out ${
        isTransparentHeroMode
          ? "border-b border-[#f7f8fa]/15 bg-[#0b192c]/25 backdrop-blur-sm"
          : "border-b border-[#dce2ec] bg-[#ffffff]/96 shadow-[0_10px_30px_-18px_rgba(11,25,44,0.18)] backdrop-blur-md"
      }`}
    >
      {/* Main navigation row */}
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 transition-all duration-300 sm:px-6 lg:gap-8 ${
          isTransparentHeroMode ? "py-4 sm:py-5" : "py-3.5"
        }`}
      >
        {/* Brand Wordmark */}
        <Link
          href="/"
          aria-label="ALFAIHA Home"
          className="shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#102a4c]"
        >
          <AlfaihaLogo
            variant={isTransparentHeroMode ? "light" : "dark"}
            showSubtitle
          />
        </Link>

        {/* Desktop Search Bar */}
        <form
          onSubmit={handleSearchSubmit}
          role="search"
          className="hidden flex-1 max-w-md lg:flex"
        >
          <label htmlFor="desktop-catalogue-search" className="sr-only">
            Search building materials, brands, or SKU
          </label>
          <div className="relative flex w-full items-center">
            <Search
              className={`pointer-events-none absolute left-3.5 h-4 w-4 transition-colors ${
                isTransparentHeroMode ? "text-[#f7f8fa]/70" : "text-[#4a586e]"
              }`}
            />
            <input
              id="desktop-catalogue-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search sanitaryware, hardware, SKU, brand..."
              className={`w-full border py-2.5 pl-10 pr-4 text-sm transition-all focus:outline-none ${
                isTransparentHeroMode
                  ? "border-[#f7f8fa]/25 bg-[#ffffff]/12 text-[#f7f8fa] placeholder:text-[#f7f8fa]/65 focus:border-[#f7f8fa]/65 focus:bg-[#ffffff]/18"
                  : "border-[#dce2ec] bg-[#f7f8fa] text-[#0b192c] placeholder:text-[#4a586e]/70 focus:border-[#102a4c] focus:bg-[#ffffff]"
              }`}
            />
          </div>
        </form>

        {/* Desktop Navigation Links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-6 lg:flex"
        >
          {/* Categories dropdown trigger */}
          <div
            className="relative"
            onMouseEnter={() => setCategoriesOpen(true)}
            onMouseLeave={() => setCategoriesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCategoriesOpen((prev) => !prev)}
              aria-expanded={categoriesOpen}
              className={`inline-flex items-center gap-1 py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors cursor-pointer ${
                isTransparentHeroMode
                  ? "text-[#f7f8fa]/90 hover:text-[#ffffff]"
                  : pathname.startsWith("/categories")
                    ? "text-[#102a4c]"
                    : "text-[#0b192c] hover:text-[#102a4c]"
              }`}
            >
              Categories
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${
                  categoriesOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {categoriesOpen && (
              <div className="absolute right-0 top-full pt-2 w-[560px]">
                <div className="border border-[#dce2ec] bg-[#ffffff] p-5 shadow-2xl">
                  <div className="mb-3 flex items-center justify-between border-b border-[#dce2ec] pb-2.5">
                    <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#d96b27]">
                      Product Categories
                    </span>
                    <Link
                      href="/categories"
                      onClick={() => setCategoriesOpen(false)}
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#102a4c] hover:underline"
                    >
                      View all
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-1.5">
                    {categories.map((cat) => (
                      <Link
                        key={cat.id}
                        href={`/categories/${cat.slug}`}
                        onClick={() => setCategoriesOpen(false)}
                        className="group flex items-center justify-between py-1.5 text-sm text-[#0b192c] transition-colors hover:text-[#102a4c]"
                      >
                        <span className="transition-transform group-hover:translate-x-0.5">
                          {cat.name}
                        </span>
                        <span className="font-mono text-[11px] text-[#4a586e]">
                          {cat.productCount}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {navLinks
            .filter((item) => item.href !== "/categories")
            .map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/" && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`py-2 text-xs font-medium uppercase tracking-[0.14em] transition-colors ${
                    isTransparentHeroMode
                      ? "text-[#f7f8fa]/90 hover:text-[#ffffff]"
                      : active
                        ? "text-[#102a4c] underline decoration-[#d96b27] underline-offset-8"
                        : "text-[#0b192c] hover:text-[#102a4c]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={openDrawer}
            aria-label={`Open enquiry cart with ${totalItems} items`}
            className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-medium uppercase tracking-[0.12em] transition-all cursor-pointer ${
              isTransparentHeroMode
                ? "border-[#f7f8fa]/45 bg-[#ffffff]/10 text-[#f7f8fa] hover:border-[#f7f8fa] hover:bg-[#f7f8fa] hover:text-[#0b192c]"
                : "border-[#102a4c] bg-[#ffffff] text-[#102a4c] hover:bg-[#102a4c] hover:text-[#f7f8fa]"
            }`}
          >
            <ClipboardList className="h-4 w-4" />
            <span className="hidden sm:inline">Enquiry</span>
            <span
              className={`inline-flex min-w-5 h-5 items-center justify-center px-1 font-mono text-[11px] font-semibold ${
                isTransparentHeroMode
                  ? "bg-[#f7f8fa] text-[#0b192c]"
                  : "bg-[#edf0f5] text-[#0b192c]"
              }`}
            >
              {isHydrated ? totalItems : 0}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
            className={`inline-flex h-9 w-9 items-center justify-center border transition-colors lg:hidden cursor-pointer ${
              isTransparentHeroMode
                ? "border-[#f7f8fa]/40 bg-[#ffffff]/10 text-[#f7f8fa]"
                : "border-[#dce2ec] bg-[#ffffff] text-[#0b192c]"
            }`}
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Secondary Category Ribbon (Desktop — appears cleanly when scrolled on Home, or always on inner pages) */}
      <div
        className={`hidden overflow-hidden border-t border-[#dce2ec]/80 bg-[#ffffff] transition-all duration-300 lg:block ${
          isTransparentHeroMode
            ? "max-h-0 border-t-0 opacity-0"
            : "max-h-12 opacity-100"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center gap-6 overflow-x-auto px-6 py-2.5 text-xs text-[#4a586e] no-scrollbar">
          {categories.slice(0, 8).map((cat) => {
            const active = pathname === `/categories/${cat.slug}`;
            return (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className={`shrink-0 transition-colors ${
                  active
                    ? "font-medium text-[#102a4c]"
                    : "hover:text-[#0b192c]"
                }`}
              >
                {cat.name}
              </Link>
            );
          })}
          <Link
            href="/categories"
            className="ml-auto shrink-0 font-medium text-[#102a4c] hover:underline"
          >
            All Categories →
          </Link>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#dce2ec] bg-[#ffffff] px-4 py-5 lg:hidden max-h-[80vh] overflow-y-auto">
          <form onSubmit={handleSearchSubmit} role="search" className="mb-5">
            <div className="relative flex items-center">
              <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#4a586e]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products, SKU, brands..."
                className="w-full border border-[#dce2ec] bg-[#f7f8fa] py-2.5 pl-10 pr-4 text-sm text-[#0b192c] focus:border-[#102a4c] focus:outline-none"
              />
            </div>
          </form>

          <nav aria-label="Mobile Navigation" className="space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block border-b border-[#edf0f5] py-3 text-sm font-medium uppercase tracking-[0.14em] text-[#0b192c]"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/enquiry"
              onClick={() => setMobileOpen(false)}
              className="block border-b border-[#edf0f5] py-3 text-sm font-medium uppercase tracking-[0.14em] text-[#102a4c]"
            >
              Request Quotation ({isHydrated ? totalItems : 0})
            </Link>
          </nav>

          <div className="mt-5">
            <p className="mb-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#d96b27]">
              Browse Categories
            </p>
            <div className="grid grid-cols-2 gap-2">
              {categories.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/categories/${cat.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="border border-[#dce2ec] bg-[#f7f8fa] px-3 py-2 text-xs text-[#0b192c]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
