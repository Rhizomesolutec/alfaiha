import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { AlfaihaLogo } from "@/components/ui/AlfaihaLogo";
import type { CategoryWithCount } from "@/types/catalogue";

interface FooterProps {
  categories: CategoryWithCount[];
}

export function Footer({ categories }: FooterProps) {
  return (
    <footer className="border-t border-[#dce2ec] bg-[#0b192c] text-[#f7f8fa]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <AlfaihaLogo variant="light" showSubtitle />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#f7f8fa]/70">
              Architectural building materials, sanitaryware, ironmongery, MEP
              essentials, and finishing systems curated for contractors,
              architects, and discerning builders.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 border border-[#f7f8fa]/15 bg-[#f7f8fa]/5 px-3.5 py-2 text-[11px] tracking-[0.12em] uppercase text-[#f7f8fa]/75">
              Catalogue &amp; Project Quotation Platform
            </div>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d96b27]">
              Categories
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[#f7f8fa]/75">
              {categories.slice(0, 7).map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/categories/${cat.slug}`}
                    className="transition-colors hover:text-[#f7f8fa]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/categories"
                  className="inline-flex items-center gap-1 text-[#d96b27] hover:text-[#f7f8fa] transition-colors"
                >
                  All Categories
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d96b27]">
              Company
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-[#f7f8fa]/75">
              <li>
                <Link
                  href="/products"
                  className="transition-colors hover:text-[#f7f8fa]"
                >
                  Product Catalogue
                </Link>
              </li>
              <li>
                <Link
                  href="/enquiry"
                  className="transition-colors hover:text-[#f7f8fa]"
                >
                  Request Quotation
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-[#f7f8fa]"
                >
                  About ALFAIHA
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="transition-colors hover:text-[#f7f8fa]"
                >
                  Contact &amp; Trade Desk
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d96b27]">
              Trade Desk &amp; Showroom
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-[#f7f8fa]/75">
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d96b27]" />
                <span>
                  ALFAIHA Building Materials Showroom
                  <br />
                  Industrial &amp; Design District
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 shrink-0 text-[#d96b27]" />
                <span>Trade Desk — Available on Enquiry</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 shrink-0 text-[#d96b27]" />
                <span>quotations@alfaiha.com</span>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#d96b27]" />
                <span>Mon – Sat: 08:30 AM – 06:30 PM</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-[#f7f8fa]/15 pt-8 text-xs text-[#f7f8fa]/55 sm:flex-row sm:items-center">
          <p>© 2026 ALFAIHA Building Materials. All rights reserved.</p>
          <p className="text-[11px]">
            Sample demonstration catalogue — specifications and availability confirmed on quotation.
          </p>
        </div>
      </div>
    </footer>
  );
}
