"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Plus,
  Minus,
  Trash2,
  ArrowRight,
  CheckCircle2,
  MessageSquare,
  Copy,
  Check,
  AlertCircle,
  ClipboardList,
} from "lucide-react";
import { useEnquiryCart } from "./EnquiryProvider";
import { submitQuotationRequest } from "@/lib/enquiry-service";
import type {
  QuotationCustomerDetails,
  QuotationSubmissionResult,
} from "@/types/catalogue";

interface FormErrors {
  customerName?: string;
  phone?: string;
  email?: string;
  location?: string;
}

export function QuotationFormView() {
  const {
    items,
    totalItems,
    isHydrated,
    updateQuantity,
    removeItem,
    clearCart,
  } = useEnquiryCart();

  const [form, setForm] = useState<QuotationCustomerDetails>({
    customerName: "",
    phone: "",
    email: "",
    companyName: "",
    location: "",
    requirements: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [result, setResult] = useState<QuotationSubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.customerName.trim() || form.customerName.trim().length < 2) {
      nextErrors.customerName = "Please enter your full name.";
    }
    const cleanPhone = form.phone.replace(/[^\d+]/g, "");
    if (!cleanPhone || cleanPhone.length < 7) {
      nextErrors.phone = "Please enter a valid contact phone number.";
    }
    if (
      form.email?.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())
    ) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.location.trim()) {
      nextErrors.location = "Please enter your project city or delivery location.";
    }
    return nextErrors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const submission = await submitQuotationRequest(form, items);
      setResult(submission);
    } catch (err) {
      setSubmitError(
        err instanceof Error
          ? err.message
          : "Unable to prepare your quotation request. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopySummary = async () => {
    if (!result) return;
    try {
      await navigator.clipboard.writeText(result.summaryText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback ignored if clipboard permissions are blocked
    }
  };

  const handleStartNew = () => {
    setResult(null);
    clearCart();
    setForm({
      customerName: "",
      phone: "",
      email: "",
      companyName: "",
      location: "",
      requirements: "",
    });
  };

  // ── CONFIRMATION VIEW ─────────────────────────────────────────────────────
  if (result) {
    return (
      <div className="mx-auto max-w-3xl border border-[#e2ddd3] bg-[#ffffff] p-8 sm:p-12">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#1d3b2d] bg-[#1d3b2d] text-[#f8f6f1]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9b7e58]">
              {result.status === "submitted_to_api"
                ? "Quotation Request Received"
                : "Quotation Summary Ready"}
            </p>
            <h2 className="mt-1 font-display text-3xl font-medium text-[#1a1b18]">
              Reference: {result.referenceId}
            </h2>
          </div>
        </div>

        <p className="mt-6 text-sm leading-relaxed text-[#555650]">
          {result.message}
        </p>

        {/* Honest frontend status banner when no backend API is connected */}
        {result.status === "prepared_locally" && (
          <div className="mt-5 flex items-start gap-3 border border-[#9b7e58]/40 bg-[#f4efe7] p-4 text-xs text-[#1a1b18]">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#9b7e58]" />
            <p className="leading-relaxed">
              <strong>Frontend Mode:</strong> No backend API endpoint is
              currently connected. Use the WhatsApp button below to send this
              formatted quotation request directly to the ALFAIHA trade desk, or
              copy the summary text.
            </p>
          </div>
        )}

        {/* Formatted Summary Preview */}
        <div className="mt-6 border border-[#e2ddd3] bg-[#f8f6f1] p-5">
          <div className="mb-3 flex items-center justify-between">
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#555650]">
              Quotation Summary
            </span>
            <button
              type="button"
              onClick={handleCopySummary}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1d3b2d] hover:underline cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Summary
                </>
              )}
            </button>
          </div>
          <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[#1a1b18]">
            {result.summaryText}
          </pre>
        </div>

        {/* Actions */}
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href={result.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#1d3b2d] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#f8f6f1] transition-colors hover:bg-[#142b20]"
          >
            <MessageSquare className="h-4 w-4" />
            Send via WhatsApp
          </a>

          <button
            type="button"
            onClick={handleStartNew}
            className="inline-flex items-center gap-2 border border-[#e2ddd3] bg-[#ffffff] px-5 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#1a1b18] transition-colors hover:border-[#1a1b18] cursor-pointer"
          >
            Clear Cart &amp; Start New Enquiry
          </button>

          <Link
            href="/products"
            className="ml-auto text-xs font-medium text-[#1d3b2d] hover:underline"
          >
            Continue Browsing →
          </Link>
        </div>
      </div>
    );
  }

  // ── FORM + SELECTED ITEMS VIEW ────────────────────────────────────────────
  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
      {/* Left: Customer Quotation Form */}
      <div className="lg:col-span-7">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="border border-[#e2ddd3] bg-[#ffffff] p-6 sm:p-8"
        >
          <div className="border-b border-[#e2ddd3] pb-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9b7e58]">
              Customer &amp; Project Information
            </p>
            <h2 className="mt-1 font-display text-2xl font-medium text-[#1a1b18]">
              Quotation Request Details
            </h2>
          </div>

          {submitError && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-2.5 border border-red-200 bg-red-50 p-4 text-xs text-red-800"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <span>{submitError}</span>
            </div>
          )}

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {/* Customer Name */}
            <div className="sm:col-span-1">
              <label
                htmlFor="customerName"
                className="block text-xs font-medium uppercase tracking-[0.12em] text-[#1a1b18]"
              >
                Customer Name <span className="text-[#9b7e58]">*</span>
              </label>
              <input
                id="customerName"
                name="customerName"
                type="text"
                required
                value={form.customerName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, customerName: e.target.value }))
                }
                placeholder="Your full name"
                className={`mt-2 w-full border bg-[#f8f6f1] px-3.5 py-3 text-sm text-[#1a1b18] focus:bg-[#ffffff] focus:outline-none ${
                  errors.customerName
                    ? "border-red-500"
                    : "border-[#e2ddd3] focus:border-[#1d3b2d]"
                }`}
              />
              {errors.customerName && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.customerName}
                </p>
              )}
            </div>

            {/* Phone Number */}
            <div className="sm:col-span-1">
              <label
                htmlFor="phone"
                className="block text-xs font-medium uppercase tracking-[0.12em] text-[#1a1b18]"
              >
                Phone / WhatsApp Number <span className="text-[#9b7e58]">*</span>
              </label>
              <input
                id="phone"
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, phone: e.target.value }))
                }
                placeholder="+971 / +91 ..."
                className={`mt-2 w-full border bg-[#f8f6f1] px-3.5 py-3 text-sm text-[#1a1b18] focus:bg-[#ffffff] focus:outline-none ${
                  errors.phone
                    ? "border-red-500"
                    : "border-[#e2ddd3] focus:border-[#1d3b2d]"
                }`}
              />
              {errors.phone && (
                <p className="mt-1.5 text-xs text-red-600">{errors.phone}</p>
              )}
            </div>

            {/* Email (Optional) */}
            <div className="sm:col-span-1">
              <label
                htmlFor="email"
                className="block text-xs font-medium uppercase tracking-[0.12em] text-[#1a1b18]"
              >
                Email Address{" "}
                <span className="text-[#555650] font-normal normal-case">
                  (Optional)
                </span>
              </label>
              <input
                id="email"
                name="email"
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, email: e.target.value }))
                }
                placeholder="name@company.com"
                className={`mt-2 w-full border bg-[#f8f6f1] px-3.5 py-3 text-sm text-[#1a1b18] focus:bg-[#ffffff] focus:outline-none ${
                  errors.email
                    ? "border-red-500"
                    : "border-[#e2ddd3] focus:border-[#1d3b2d]"
                }`}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-600">{errors.email}</p>
              )}
            </div>

            {/* Company Name (Optional) */}
            <div className="sm:col-span-1">
              <label
                htmlFor="companyName"
                className="block text-xs font-medium uppercase tracking-[0.12em] text-[#1a1b18]"
              >
                Company / Studio{" "}
                <span className="text-[#555650] font-normal normal-case">
                  (Optional)
                </span>
              </label>
              <input
                id="companyName"
                name="companyName"
                type="text"
                value={form.companyName}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, companyName: e.target.value }))
                }
                placeholder="Contractor, architect, or firm"
                className="mt-2 w-full border border-[#e2ddd3] bg-[#f8f6f1] px-3.5 py-3 text-sm text-[#1a1b18] focus:border-[#1d3b2d] focus:bg-[#ffffff] focus:outline-none"
              />
            </div>

            {/* Location */}
            <div className="sm:col-span-2">
              <label
                htmlFor="location"
                className="block text-xs font-medium uppercase tracking-[0.12em] text-[#1a1b18]"
              >
                Project Location / City <span className="text-[#9b7e58]">*</span>
              </label>
              <input
                id="location"
                name="location"
                type="text"
                required
                value={form.location}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, location: e.target.value }))
                }
                placeholder="City, district, or site location"
                className={`mt-2 w-full border bg-[#f8f6f1] px-3.5 py-3 text-sm text-[#1a1b18] focus:bg-[#ffffff] focus:outline-none ${
                  errors.location
                    ? "border-red-500"
                    : "border-[#e2ddd3] focus:border-[#1d3b2d]"
                }`}
              />
              {errors.location && (
                <p className="mt-1.5 text-xs text-red-600">{errors.location}</p>
              )}
            </div>

            {/* Additional Requirements */}
            <div className="sm:col-span-2">
              <label
                htmlFor="requirements"
                className="block text-xs font-medium uppercase tracking-[0.12em] text-[#1a1b18]"
              >
                Additional Requirements{" "}
                <span className="text-[#555650] font-normal normal-case">
                  (Optional)
                </span>
              </label>
              <textarea
                id="requirements"
                name="requirements"
                rows={4}
                value={form.requirements}
                onChange={(e) =>
                  setForm((prev) => ({ ...prev, requirements: e.target.value }))
                }
                placeholder="Preferred finishes, target delivery dates, BOQ notes, or unlisted products..."
                className="mt-2 w-full border border-[#e2ddd3] bg-[#f8f6f1] px-3.5 py-3 text-sm text-[#1a1b18] focus:border-[#1d3b2d] focus:bg-[#ffffff] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-8 border-t border-[#e2ddd3] pt-6">
            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full items-center justify-center gap-2.5 bg-[#1d3b2d] px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#f8f6f1] transition-colors hover:bg-[#142b20] disabled:opacity-60 sm:w-auto cursor-pointer"
            >
              {submitting ? "Preparing Quotation..." : "Prepare Quotation Request"}
              <ArrowRight className="h-4 w-4" />
            </button>
            <p className="mt-3 text-xs text-[#555650]">
              No payment is collected online. Submitting generates a structured
              quotation summary ready for WhatsApp dispatch or API submission.
            </p>
          </div>
        </form>
      </div>

      {/* Right: Selected Products Summary */}
      <div className="lg:col-span-5">
        <div className="border border-[#e2ddd3] bg-[#ffffff] p-6">
          <div className="flex items-center justify-between border-b border-[#e2ddd3] pb-4">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9b7e58]">
                Selected Materials
              </p>
              <h2 className="mt-0.5 text-lg font-semibold text-[#1a1b18]">
                Enquiry Cart ({isHydrated ? totalItems : 0})
              </h2>
            </div>
            {items.length > 0 && (
              <button
                type="button"
                onClick={clearCart}
                className="text-xs text-[#555650] underline underline-offset-2 hover:text-[#1a1b18] cursor-pointer"
              >
                Clear all
              </button>
            )}
          </div>

          {!isHydrated ? (
            <div className="py-10 text-center text-xs text-[#555650]">
              Loading your enquiry list...
            </div>
          ) : items.length === 0 ? (
            <div className="py-10 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center border border-[#e2ddd3] bg-[#f8f6f1] text-[#555650]">
                <ClipboardList className="h-5 w-5" />
              </div>
              <p className="text-sm font-medium text-[#1a1b18]">
                No products selected yet
              </p>
              <p className="mt-1.5 text-xs text-[#555650]">
                You can still submit a general enquiry, or add specific items
                from the catalogue first.
              </p>
              <Link
                href="/products"
                className="mt-5 inline-flex items-center gap-1.5 border border-[#1d3b2d] px-4 py-2 text-xs font-medium uppercase tracking-[0.14em] text-[#1d3b2d] transition-colors hover:bg-[#1d3b2d] hover:text-[#f8f6f1]"
              >
                Browse Products
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          ) : (
            <ul className="mt-4 divide-y divide-[#efece4]">
              {items.map((item) => (
                <li key={item.key} className="py-4 first:pt-0">
                  <div className="flex gap-3.5">
                    <Link
                      href={`/products/${item.slug}`}
                      className="relative h-16 w-16 shrink-0 overflow-hidden border border-[#e2ddd3] bg-[#efece4]"
                    >
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="64px"
                        className="object-cover"
                      />
                    </Link>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <Link
                          href={`/products/${item.slug}`}
                          className="truncate text-sm font-medium text-[#1a1b18] hover:text-[#1d3b2d]"
                        >
                          {item.name}
                        </Link>
                        <button
                          type="button"
                          onClick={() => removeItem(item.key)}
                          aria-label={`Remove ${item.name}`}
                          className="p-0.5 text-[#555650] hover:text-[#1a1b18] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {item.variantLabel && (
                        <p className="mt-0.5 truncate text-xs text-[#555650]">
                          {item.variantLabel}
                        </p>
                      )}
                      <p className="mt-0.5 font-mono text-[11px] text-[#555650]">
                        {item.brand} · {item.sku}
                      </p>

                      <div className="mt-2.5 flex items-center justify-between">
                        <div className="inline-flex items-center border border-[#e2ddd3] bg-[#f8f6f1]">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="flex h-7 w-7 items-center justify-center hover:bg-[#efece4] cursor-pointer"
                          >
                            <Minus className="h-3 w-3" />
                          </button>
                          <span className="min-w-7 px-1.5 text-center font-mono text-xs font-medium">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuantity(item.key, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="flex h-7 w-7 items-center justify-center hover:bg-[#efece4] cursor-pointer"
                          >
                            <Plus className="h-3 w-3" />
                          </button>
                        </div>

                        <span className="text-xs font-medium text-[#1d3b2d]">
                          {item.unit ? `${item.quantity} × ${item.unit}` : item.priceLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}

          {items.length > 0 && (
            <div className="mt-5 border-t border-[#e2ddd3] pt-4">
              <Link
                href="/products"
                className="text-xs font-medium text-[#1d3b2d] hover:underline"
              >
                + Add more products from catalogue
              </Link>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
