import type { Brand } from "@/types/catalogue";

/**
 * Demonstration partner brands for the initial ALFAIHA catalogue UI.
 * Replace or manage via the future Admin Panel / CMS database.
 */
export const SAMPLE_BRANDS: Brand[] = [
  {
    id: "brand-grohe",
    name: "GROHE",
    slug: "grohe",
    specialty: "Sanitaryware & Brassware",
    origin: "Germany",
    featured: true,
    isSampleData: true,
  },
  {
    id: "brand-geberit",
    name: "Geberit",
    slug: "geberit",
    specialty: "Concealed Sanitary & Plumbing Systems",
    origin: "Switzerland",
    featured: true,
    isSampleData: true,
  },
  {
    id: "brand-hafele",
    name: "Häfele",
    slug: "hafele",
    specialty: "Architectural Hardware & Ironmongery",
    origin: "Germany",
    featured: true,
    isSampleData: true,
  },
  {
    id: "brand-bosch",
    name: "Bosch Professional",
    slug: "bosch-professional",
    specialty: "Power Tools & Measuring Systems",
    origin: "Germany",
    featured: true,
    isSampleData: true,
  },
  {
    id: "brand-schneider",
    name: "Schneider Electric",
    slug: "schneider-electric",
    specialty: "Wiring Accessories & Switchgear",
    origin: "France",
    featured: true,
    isSampleData: true,
  },
  {
    id: "brand-mapei",
    name: "MAPEI",
    slug: "mapei",
    specialty: "Adhesives, Grouts & Waterproofing",
    origin: "Italy",
    featured: true,
    isSampleData: true,
  },
  {
    id: "brand-jotun",
    name: "Jotun",
    slug: "jotun",
    specialty: "Architectural Coatings & Paints",
    origin: "Norway",
    featured: true,
    isSampleData: true,
  },
  {
    id: "brand-rak",
    name: "RAK Ceramics",
    slug: "rak-ceramics",
    specialty: "Porcelain Slabs & Architectural Tiles",
    origin: "UAE",
    featured: true,
    isSampleData: true,
  },
  {
    id: "brand-3m",
    name: "3M Safety",
    slug: "3m-safety",
    specialty: "Personal Protective Equipment",
    origin: "USA",
    featured: false,
    isSampleData: true,
  },
];
