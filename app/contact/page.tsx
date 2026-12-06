import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { MapPin, Mail, Clock, MessageSquare, ArrowRight, FileText } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact & Trade Desk",
  description:
    "Connect with the ALFAIHA building materials trade desk for project quotations, technical specifications, and showroom visits.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#f7f8fa]">
      <section className="border-b border-[#dce2ec] bg-[#ffffff]">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#d96b27]">
            Showroom &amp; Trade Desk
          </p>
          <h1 className="mt-2 font-display text-3xl font-medium text-[#0b192c] sm:text-5xl">
            Contact ALFAIHA
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#4a586e] sm:text-base">
            Reach out for architectural specifications, contractor trade
            accounts, product samples, or project-scale quotations.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Details */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-7">
            <div className="border border-[#dce2ec] bg-[#ffffff] p-7">
              <MapPin className="h-5 w-5 text-[#d96b27]" />
              <h2 className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-[#0b192c]">
                Showroom Location
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4a586e]">
                ALFAIHA Building Materials Showroom
                <br />
                Industrial &amp; Design District
                <br />
                Appointments &amp; Walk-ins Welcome
              </p>
            </div>

            <div className="border border-[#dce2ec] bg-[#ffffff] p-7">
              <Clock className="h-5 w-5 text-[#d96b27]" />
              <h2 className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-[#0b192c]">
                Trade Desk Hours
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4a586e]">
                Monday – Saturday
                <br />
                08:30 AM – 06:30 PM
                <br />
                Sunday: Closed
              </p>
            </div>

            <div className="border border-[#dce2ec] bg-[#ffffff] p-7">
              <Mail className="h-5 w-5 text-[#d96b27]" />
              <h2 className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-[#0b192c]">
                Quotations &amp; BOQ
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4a586e]">
                quotations@alfaiha.com
                <br />
                Send project schedules, product SKUs, or Bills of Quantities for
                itemized pricing.
              </p>
            </div>

            <div className="border border-[#dce2ec] bg-[#ffffff] p-7">
              <MessageSquare className="h-5 w-5 text-[#d96b27]" />
              <h2 className="mt-4 text-sm font-semibold uppercase tracking-[0.14em] text-[#0b192c]">
                WhatsApp Trade Desk
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4a586e]">
                Build your material list in our digital catalogue and send your
                structured quotation request directly over WhatsApp.
              </p>
            </div>
          </div>

          {/* Action Card */}
          <div className="lg:col-span-5">
            <div className="relative flex h-full flex-col justify-between overflow-hidden border border-[#102a4c] bg-[#0b192c] p-8 text-[#f7f8fa]">
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-[#102a4c] via-[#d96b27] to-[#102a4c]"
              />
              <div>
                <FileText className="h-6 w-6 text-[#d96b27]" />
                <p className="mt-5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#d96b27]">
                  Direct Quotation Form
                </p>
                <h2 className="mt-2 font-display text-3xl font-medium">
                  Ready to submit your material requirements?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#f7f8fa]/80">
                  Use our dedicated quotation form to review selected catalogue
                  products, specify quantities, and generate an instant
                  reference for our trade team.
                </p>
              </div>

              <div className="mt-8 flex flex-col gap-3">
                <Link
                  href="/enquiry"
                  className="inline-flex items-center justify-center gap-2 bg-[#d96b27] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#ffffff] transition-colors hover:bg-[#b85418]"
                >
                  Open Request Quotation Form
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center justify-center gap-2 border border-[#f7f8fa]/35 px-6 py-3.5 text-xs font-medium uppercase tracking-[0.16em] text-[#f7f8fa] transition-colors hover:border-[#f7f8fa]"
                >
                  Browse Product Catalogue
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
