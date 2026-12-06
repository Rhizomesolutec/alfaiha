import type { Metadata } from "next";
import { Geist, Geist_Mono, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { EnquiryProvider } from "@/components/enquiry/EnquiryProvider";
import { EnquiryCartDrawer } from "@/components/enquiry/EnquiryCartDrawer";
import { FloatingEnquiryButton } from "@/components/enquiry/FloatingEnquiryButton";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { getCategoriesWithCounts } from "@/lib/catalogue";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "ALFAIHA — Architectural Building Materials & Trade Supply",
    template: "%s | ALFAIHA Building Materials",
  },
  description:
    "Premium building materials, sanitaryware, architectural hardware, porcelain slabs, plumbing, electricals, and project supply. Browse the ALFAIHA catalogue and request a tailored quotation.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  const categories = getCategoriesWithCounts();

  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#f7f8fa] text-[#0b192c]">
        <EnquiryProvider>
          <Navbar categories={categories} />
          <main className="flex-1 overflow-x-clip">{children}</main>
          <Footer categories={categories} />
          <EnquiryCartDrawer />
          <FloatingEnquiryButton />
        </EnquiryProvider>
      </body>
    </html>
  );
}
