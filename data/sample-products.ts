import type { Product } from "@/types/catalogue";
import { STG_EXTENDED_PRODUCTS } from "./stg-catalog-products";

/**
 * SAMPLE DEMONSTRATION CATALOGUE DATA
 * ---------------------------------------------------------------------------
 * These records are realistic demonstration products created solely to power
 * the ALFAIHA catalogue UI. They do NOT represent live ALFAIHA stock or
 * confirmed pricing.
 *
 * To connect real inventory:
 * Replace the data source inside `lib/catalogue.ts` with queries to your
 * database (Supabase, PostgreSQL, MongoDB, or Admin API).
 */
const CORE_SAMPLE_PRODUCTS: Product[] = [
  // ── SANITARYWARE ──────────────────────────────────────────────────────────
  {
    id: "prod-001",
    slug: "essence-concealed-basin-mixer-brushed-bronze",
    name: "Essence Concealed Wall-Mounted Basin Mixer",
    brand: "GROHE",
    brandSlug: "grohe",
    category: "Sanitaryware",
    categorySlug: "sanitaryware",
    sku: "AF-SAN-101",
    shortDescription:
      "Minimalist two-hole wall-mounted basin mixer with PVD brushed warm bronze finish and SilkMove ceramic cartridge.",
    description:
      "Engineered for contemporary architectural washrooms, the Essence Concealed Basin Mixer pairs a slender 183mm spout with precision temperature control. Finished in scratch-resistant PVD brushed bronze for lasting durability in residential and hospitality installations.",
    images: ["/images/cat-sanitaryware.webp", "/images/cat-bathroom-acc.webp"],
    specifications: [
      { label: "Mounting Type", value: "Wall-mounted concealed (2-hole)" },
      { label: "Spout Projection", value: "183 mm" },
      { label: "Cartridge", value: "28 mm ceramic cartridge" },
      { label: "Flow Rate", value: "5.7 L/min @ 3 bar (Water-Saving)" },
      { label: "Body Material", value: "DZR Solid Brass" },
      { label: "Finish Process", value: "PVD Scratch-Resistant Coating" },
    ],
    variants: [
      {
        id: "v-bronze-183",
        label: "Brushed Warm Bronze — 183mm Spout",
        skuSuffix: "BRZ-183",
        finish: "Brushed Warm Bronze",
        size: "183mm",
      },
      {
        id: "v-graphite-183",
        label: "Brushed Hard Graphite — 183mm Spout",
        skuSuffix: "GRF-183",
        finish: "Brushed Hard Graphite",
        size: "183mm",
      },
      {
        id: "v-bronze-230",
        label: "Brushed Warm Bronze — 230mm Spout",
        skuSuffix: "BRZ-230",
        finish: "Brushed Warm Bronze",
        size: "230mm",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: true,
    availability: "Available to Order",
    unit: "Set",
    isSampleData: true,
  },
  {
    id: "prod-002",
    slug: "architectural-matte-ceramic-countertop-basin",
    name: "Monolith Matte White Countertop Washbasin",
    brand: "RAK Ceramics",
    brandSlug: "rak-ceramics",
    category: "Sanitaryware",
    categorySlug: "sanitaryware",
    sku: "AF-SAN-108",
    shortDescription:
      "Thin-rim vitreous china vessel basin with silk-matte anti-stain glaze for refined residential and boutique hotel interiors.",
    description:
      "Crafted from high-density vitreous china with an ultra-slim 6mm architectural rim, the Monolith Countertop Washbasin delivers crisp geometry and effortless maintenance. Compatible with wall-mounted or tall deck-mounted basin mixers.",
    images: ["/images/cat-sanitaryware.webp", "/images/hero-architecture.webp"],
    specifications: [
      { label: "Dimensions", value: "580 × 380 × 145 mm" },
      { label: "Rim Thickness", value: "6 mm fine-edge ceramic" },
      { label: "Material", value: "High-Density Vitreous China" },
      { label: "Overflow", value: "Without overflow (requires unslotted waste)" },
      { label: "Surface Finish", value: "Silk Matte Glaze" },
      { label: "Compliance", value: "EN 14688 Certified" },
    ],
    variants: [
      {
        id: "v-matte-white",
        label: "Matte White (580 × 380 mm)",
        skuSuffix: "MW-580",
        finish: "Matte White",
        size: "580 × 380 mm",
      },
      {
        id: "v-warm-greige",
        label: "Warm Greige Matte (580 × 380 mm)",
        skuSuffix: "WG-580",
        finish: "Warm Greige",
        size: "580 × 380 mm",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: true,
    availability: "Inquire for Availability",
    unit: "Unit",
    isSampleData: true,
  },
  {
    id: "prod-003",
    slug: "duofix-concealed-cistern-frame-system",
    name: "Duofix Concealed Cistern & Wall-Hung WC Frame",
    brand: "Geberit",
    brandSlug: "geberit",
    category: "Sanitaryware",
    categorySlug: "sanitaryware",
    sku: "AF-SAN-114",
    shortDescription:
      "Self-supporting powder-coated steel installation frame with dual-flush concealed cistern rated up to 400 kg.",
    description:
      "Industry-standard concealed cistern system engineered for drywall and masonry partitions. Features insulated anti-condensation tank, whisper-quiet fill valve, and tool-free front service access behind the actuator plate.",
    images: ["/images/cat-sanitaryware.webp", "/images/cat-plumbing.webp"],
    specifications: [
      { label: "Frame Height", value: "1120 mm (Standard)" },
      { label: "Load Capacity", value: "400 kg static load tested" },
      { label: "Flush Volume", value: "Dual flush 3 / 6 L (adjustable)" },
      { label: "Water Supply", value: "Rear or top center R 1/2\"" },
      { label: "Acoustic Rating", value: "Group I low-noise fill valve" },
    ],
    variants: [
      {
        id: "v-1120-std",
        label: "1120 mm Frame — Sigma 12 cm Cistern",
        skuSuffix: "1120-S12",
        size: "1120 mm",
      },
      {
        id: "v-1120-slim",
        label: "1120 mm Frame — Sigma 8 cm Slim Cistern",
        skuSuffix: "1120-S8",
        size: "1120 mm (Slim)",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: false,
    availability: "Project Supply",
    unit: "Set",
    isSampleData: true,
  },

  // ── HARDWARE ──────────────────────────────────────────────────────────────
  {
    id: "prod-004",
    slug: "architectural-lever-handle-set-brushed-bronze",
    name: "Linear Solid Brass Architectural Door Lever Set",
    brand: "Häfele",
    brandSlug: "hafele",
    category: "Ironmongery",
    categorySlug: "ironmongery",
    sku: "AF-HRD-201",
    shortDescription:
      "Heavy-duty sprung lever handle on concealed 5mm slimline rose, tested to EN 1906 Grade 4 commercial usage.",
    description:
      "Precision-machined from solid brass bar stock, the Linear Lever Set brings tactile weight and clean architectural lines to timber and acoustic doors. Supplied complete with concealed fixings, 8mm spindle, and matching escutcheons.",
    images: ["/images/cat-hardware.webp"],
    specifications: [
      { label: "Usage Class", value: "EN 1906 Grade 4 (Heavy Commercial)" },
      { label: "Base Material", value: "Solid Brass" },
      { label: "Rose Profile", value: "52 mm diameter × 5 mm slim rose" },
      { label: "Door Thickness", value: "38 – 55 mm" },
      { label: "Spindle", value: "8 mm solid steel spindle" },
      { label: "Fire Rating", value: "Suitable for FD30 / FD60 timber doors" },
    ],
    variants: [
      {
        id: "v-brz-euro",
        label: "Brushed Antique Bronze — Euro Profile",
        skuSuffix: "BAB-EP",
        finish: "Brushed Antique Bronze",
      },
      {
        id: "v-blk-euro",
        label: "Matte Charcoal Black — Euro Profile",
        skuSuffix: "MCB-EP",
        finish: "Matte Charcoal Black",
      },
      {
        id: "v-brz-wc",
        label: "Brushed Antique Bronze — Privacy WC Turn",
        skuSuffix: "BAB-WC",
        finish: "Brushed Antique Bronze",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: true,
    availability: "Available to Order",
    unit: "Pair",
    isSampleData: true,
  },
  {
    id: "prod-005",
    slug: "concealed-3d-adjustable-architectural-hinge",
    name: "Tectus 3D Adjustable Concealed Door Hinge",
    brand: "Häfele",
    brandSlug: "hafele",
    category: "Ironmongery",
    categorySlug: "ironmongery",
    sku: "AF-HRD-209",
    shortDescription:
      "Flush-mounted concealed hinge supporting up to 120 kg per pair with independent 3-axis micro-adjustment.",
    description:
      "Designed for flush architectural door frames where visible knuckles disrupt the wall plane. Features maintenance-free slide bearings and ±3 mm horizontal, vertical, and depth alignment without removing the door leaf.",
    images: ["/images/cat-hardware.webp"],
    specifications: [
      { label: "Load Capacity", value: "120 kg (with 2 hinges)" },
      { label: "Opening Angle", value: "180°" },
      { label: "3D Adjustment", value: "Side ±3 mm, Height ±3 mm, Compression ±1 mm" },
      { label: "Minimum Door Thickness", value: "40 mm" },
      { label: "Finish", value: "PVD Bronze / Matte Black / Satin Stainless" },
    ],
    variants: [
      {
        id: "v-80kg-blk",
        label: "80 kg Capacity — Matte Black",
        skuSuffix: "80-BLK",
        finish: "Matte Black",
      },
      {
        id: "v-120kg-brz",
        label: "120 kg Capacity — Brushed Bronze",
        skuSuffix: "120-BRZ",
        finish: "Brushed Bronze",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: false,
    availability: "Project Supply",
    unit: "Piece",
    isSampleData: true,
  },
  {
    id: "prod-006",
    slug: "heavy-duty-stainless-mortise-sashlock",
    name: "Fire-Rated Stainless Steel Mortise Sashlock",
    brand: "Häfele",
    brandSlug: "hafele",
    category: "Ironmongery",
    categorySlug: "ironmongery",
    sku: "AF-HRD-215",
    shortDescription:
      "CE-marked DIN standard 60mm backset mortise lockcase with anti-rattle latch and hardened steel deadbolt.",
    description:
      "Built for commercial corridors, offices, and luxury residences requiring smooth latch action and certified fire-door compliance. Reversible latch bolt allows quick left- or right-hand installation.",
    images: ["/images/cat-hardware.webp"],
    specifications: [
      { label: "Standard", value: "EN 12209 Certified, CE Marked" },
      { label: "Backset", value: "60 mm" },
      { label: "Centers", value: "72 mm (Euro Profile)" },
      { label: "Forend & Strike", value: "Grade 304 Stainless Steel (24 mm)" },
      { label: "Deadbolt Throw", value: "20 mm double-throw" },
    ],
    variants: [
      {
        id: "v-60-sss",
        label: "60 mm Backset — Satin Stainless",
        skuSuffix: "60-SSS",
        finish: "Satin Stainless",
      },
      {
        id: "v-60-blk",
        label: "60 mm Backset — Matte Black Forend",
        skuSuffix: "60-BLK",
        finish: "Matte Black",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: false,
    availability: "Available to Order",
    unit: "Piece",
    isSampleData: true,
  },

  // ── TILES & FLOORING ──────────────────────────────────────────────────────
  {
    id: "prod-007",
    slug: "travertino-ivory-honed-porcelain-slab",
    name: "Travertino Ivory Honed Porcelain Slab (1200×600)",
    brand: "RAK Ceramics",
    brandSlug: "rak-ceramics",
    category: "Tiles & Flooring",
    categorySlug: "tiles-flooring",
    sku: "AF-TIL-301",
    shortDescription:
      "Rectified full-body porcelain slab replicating vein-cut Roman travertine with a soft honed R10 finish.",
    description:
      "Combines the organic warmth of natural limestone with the zero-porosity performance of high-fired porcelain. Precision rectified edges allow minimal 1.5 mm grout joints for seamless residential floors and feature walls.",
    images: ["/images/cat-tiles.webp", "/images/hero-architecture.webp"],
    specifications: [
      { label: "Dimensions", value: "1200 × 600 × 9.5 mm" },
      { label: "Edge Type", value: "Rectified" },
      { label: "Slip Resistance", value: "R10 / A+B" },
      { label: "Water Absorption", value: "< 0.1% (ISO 10545-3)" },
      { label: "Surface", value: "Honed Matte" },
      { label: "Coverage per Box", value: "1.44 m² (2 slabs)" },
    ],
    variants: [
      {
        id: "v-1200x600",
        label: "1200 × 600 mm — Warm Ivory Honed",
        skuSuffix: "IVR-1260",
        size: "1200 × 600 mm",
        finish: "Warm Ivory Honed",
      },
      {
        id: "v-1200x1200",
        label: "1200 × 1200 mm — Warm Ivory Honed",
        skuSuffix: "IVR-1212",
        size: "1200 × 1200 mm",
        finish: "Warm Ivory Honed",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: true,
    availability: "Project Supply",
    unit: "m²",
    isSampleData: true,
  },
  {
    id: "prod-008",
    slug: "basalt-charcoal-exterior-paver-20mm",
    name: "Basalt Charcoal 20mm Architectural Exterior Paver",
    brand: "RAK Ceramics",
    brandSlug: "rak-ceramics",
    category: "Tiles & Flooring",
    categorySlug: "tiles-flooring",
    sku: "AF-TIL-309",
    shortDescription:
      "High-load 20mm porcelain landscape paver with R11 anti-slip texture for terraces, pool surrounds, and courtyards.",
    description:
      "Engineered for dry-laid installation on gravel, grass, or adjustable pedestals, as well as conventional adhesive bedding. Frost-proof, stain-resistant, and fade-proof under intense UV exposure.",
    images: ["/images/cat-tiles.webp"],
    specifications: [
      { label: "Dimensions", value: "600 × 600 × 20 mm" },
      { label: "Slip Resistance", value: "R11 (Wet & Exterior Rated)" },
      { label: "Breaking Load", value: "> 10,000 N" },
      { label: "Installation", value: "Pedestal, gravel, or adhesive" },
      { label: "Finish", value: "Structured Matte Basalt" },
    ],
    variants: [
      {
        id: "v-charcoal-600",
        label: "600 × 600 × 20 mm — Basalt Charcoal",
        skuSuffix: "CHR-6020",
        size: "600 × 600 mm",
      },
      {
        id: "v-sand-600",
        label: "600 × 600 × 20 mm — Limestone Sand",
        skuSuffix: "SND-6020",
        size: "600 × 600 mm",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: false,
    availability: "Project Supply",
    unit: "m²",
    isSampleData: true,
  },

  // ── PLUMBING ──────────────────────────────────────────────────────────────
  {
    id: "prod-009",
    slug: "forged-brass-manifold-distribution-assembly",
    name: "Forged Brass 6-Way Water Distribution Manifold",
    brand: "Geberit",
    brandSlug: "geberit",
    category: "Plumbing",
    categorySlug: "plumbing",
    sku: "AF-PLB-401",
    shortDescription:
      "Precision CW617N forged brass manifold with individual quarter-turn isolation valves and color-coded indices.",
    description:
      "Centralizes hot and cold potable water distribution for apartments and villas, minimizing concealed joints and enabling individual fixture isolation without disrupting the rest of the building.",
    images: ["/images/cat-plumbing.webp"],
    specifications: [
      { label: "Body Material", value: "CW617N Forged Brass (Nickel Plated)" },
      { label: "Main Inlet", value: "1\" BSP Female / Male" },
      { label: "Branch Outlets", value: "6 × 1/2\" Eurocone" },
      { label: "Max Operating Pressure", value: "10 bar" },
      { label: "Temperature Range", value: "5°C to 95°C" },
    ],
    variants: [
      {
        id: "v-4way",
        label: "4-Way Distribution Manifold",
        skuSuffix: "4W",
        size: "4-Way",
      },
      {
        id: "v-6way",
        label: "6-Way Distribution Manifold",
        skuSuffix: "6W",
        size: "6-Way",
      },
      {
        id: "v-8way",
        label: "8-Way Distribution Manifold",
        skuSuffix: "8W",
        size: "8-Way",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: true,
    availability: "Available to Order",
    unit: "Assembly",
    isSampleData: true,
  },
  {
    id: "prod-010",
    slug: "silent-pro-acoustic-drainage-pipe-system",
    name: "Silent-Pro Mineral-Reinforced Acoustic Drainage Pipe",
    brand: "Geberit",
    brandSlug: "geberit",
    category: "Plumbing",
    categorySlug: "plumbing",
    sku: "AF-PLB-412",
    shortDescription:
      "High-density PP-MD acoustic soil and waste pipe engineered to reduce flow noise in multi-storey buildings.",
    description:
      "Push-fit socketed drainage pipe with EPDM sealing rings, formulated with mineral reinforcement to dampen airborne and structure-borne hydraulic noise in residential towers and hotels.",
    images: ["/images/cat-plumbing.webp"],
    specifications: [
      { label: "Material", value: "Mineral-Reinforced Polypropylene (PP-MD)" },
      { label: "Acoustic Performance", value: "14 dB(A) @ 2 L/s (DIN 4109)" },
      { label: "Ring Stiffness", value: "SN4" },
      { label: "Standard Length", value: "3000 mm" },
      { label: "Jointing", value: "Push-fit with EPDM seal" },
    ],
    variants: [
      {
        id: "v-dn75",
        label: "DN 75 mm × 3m Length",
        skuSuffix: "DN75",
        size: "DN 75",
      },
      {
        id: "v-dn110",
        label: "DN 110 mm × 3m Length",
        skuSuffix: "DN110",
        size: "DN 110",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: false,
    availability: "Project Supply",
    unit: "Length (3m)",
    isSampleData: true,
  },

  // ── ELECTRICALS ───────────────────────────────────────────────────────────
  {
    id: "prod-011",
    slug: "avatar-flat-plate-modular-switch-series",
    name: "Architectural Brushed Metal Modular Switch & Socket Plate",
    brand: "Schneider Electric",
    brandSlug: "schneider-electric",
    category: "Electricals",
    categorySlug: "electricals",
    sku: "AF-ELC-501",
    shortDescription:
      "Frameless ultra-slim 2-gang architectural rocker switch with soft-touch mechanism and concealed screw grid.",
    description:
      "Designed to sit nearly flush with plaster and stone wall finishes, this modular wiring accessory range combines crisp tactile switching with BS/IEC certified safety shutters and silver-alloy contacts.",
    images: ["/images/cat-electricals.webp"],
    specifications: [
      { label: "Rated Current", value: "16 AX / 250V AC" },
      { label: "Plate Profile", value: "4.5 mm ultra-slim architectural edge" },
      { label: "Standard", value: "IEC 60669-1 / BS EN 60669" },
      { label: "Terminals", value: "Color-coded captive screw terminals" },
      { label: "Mounting Box", value: "Standard 35 mm / 47 mm flush box" },
    ],
    variants: [
      {
        id: "v-2g-alu",
        label: "2-Gang Switch — Brushed Aluminum",
        skuSuffix: "2G-ALU",
        finish: "Brushed Aluminum",
      },
      {
        id: "v-2g-chr",
        label: "2-Gang Switch — Matte Charcoal",
        skuSuffix: "2G-CHR",
        finish: "Matte Charcoal",
      },
      {
        id: "v-13a-alu",
        label: "13A Switched Socket — Brushed Aluminum",
        skuSuffix: "13A-ALU",
        finish: "Brushed Aluminum",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: true,
    availability: "Available to Order",
    unit: "Piece",
    isSampleData: true,
  },
  {
    id: "prod-012",
    slug: "deep-recessed-architectural-led-downlight",
    name: "Deep-Baffle Anti-Glare Architectural LED Downlight (12W)",
    brand: "Schneider Electric",
    brandSlug: "schneider-electric",
    category: "Electricals",
    categorySlug: "electricals",
    sku: "AF-ELC-514",
    shortDescription:
      "CRI 95+ warm architectural recessed downlight with UGR < 16 darklight reflector and flicker-free driver.",
    description:
      "Precision die-cast aluminum housing engineered for quiet ceilings in luxury homes, galleries, and executive offices. Deep optical shielding eliminates direct glare while rendering natural stone and timber tones accurately.",
    images: ["/images/cat-electricals.webp"],
    specifications: [
      { label: "Power / Output", value: "12W / 1080 lm" },
      { label: "Color Rendering", value: "CRI ≥ 95 (R9 > 80)" },
      { label: "Glare Rating", value: "UGR < 16" },
      { label: "Cutout Diameter", value: "75 mm" },
      { label: "Ingress Protection", value: "IP44 (Front)" },
      { label: "Dimming", value: "DALI-2 / 0-10V / Phase-Cut options" },
    ],
    variants: [
      {
        id: "v-2700k-blk",
        label: "2700K Warm White — Matte Black Baffle",
        skuSuffix: "27K-BLK",
        finish: "Matte Black",
      },
      {
        id: "v-3000k-wht",
        label: "3000K Architectural White — Matte White Baffle",
        skuSuffix: "30K-WHT",
        finish: "Matte White",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: false,
    availability: "Inquire for Availability",
    unit: "Piece",
    isSampleData: true,
  },

  // ── POWER TOOLS ───────────────────────────────────────────────────────────
  {
    id: "prod-013",
    slug: "gsb-18v-110c-brushless-hammer-drill",
    name: "GSB 18V-110 C Professional Brushless Combi Drill",
    brand: "Bosch Professional",
    brandSlug: "bosch-professional",
    category: "Power Tools",
    categorySlug: "power-tools",
    sku: "AF-PWT-601",
    shortDescription:
      "High-torque 110 Nm cordless brushless hammer drill with full-metal chuck and KickBack Control.",
    description:
      "Built for demanding structural timber, steel, and masonry applications. Powered by a high-efficiency brushless motor with electronic motor protection, precision clutch, and auxiliary side handle.",
    images: ["/images/cat-power-tools.webp"],
    specifications: [
      { label: "Battery Voltage", value: "18V Li-Ion Platform" },
      { label: "Max Torque (Hard / Soft)", value: "110 / 47 Nm" },
      { label: "Chuck Capacity", value: "1.5 – 13 mm Full-Metal Röhm" },
      { label: "No-Load Speed", value: "0–480 / 0–2,100 rpm" },
      { label: "Safety Feature", value: "Electronic KickBack Control" },
    ],
    variants: [
      {
        id: "v-bare",
        label: "Bare Tool Only (L-BOXX Case)",
        skuSuffix: "BARE",
      },
      {
        id: "v-kit-2x5ah",
        label: "Full Kit — 2 × 5.0Ah Batteries + Fast Charger",
        skuSuffix: "KIT-5AH",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: true,
    availability: "Available to Order",
    unit: "Kit",
    isSampleData: true,
  },
  {
    id: "prod-014",
    slug: "gll-3-80-cg-green-line-laser-level",
    name: "GLL 3-80 CG 3×360° Green Beam Architectural Laser Level",
    brand: "Bosch Professional",
    brandSlug: "bosch-professional",
    category: "Power Tools",
    categorySlug: "power-tools",
    sku: "AF-PWT-608",
    shortDescription:
      "High-visibility green laser projecting three 360° planes for simultaneous horizontal and vertical alignment.",
    description:
      "Ideal for tile layout, suspended ceilings, partition framing, and millwork installation. Delivers up to 4× better visibility than red beams in bright interior daylight, with ±0.2 mm/m leveling accuracy.",
    images: ["/images/cat-power-tools.webp"],
    specifications: [
      { label: "Laser Diode", value: "Green Beam (500–540 nm, Class 2)" },
      { label: "Working Range", value: "30 m (120 m with receiver)" },
      { label: "Accuracy", value: "±0.2 mm/m" },
      { label: "Self-Leveling Range", value: "±4° in < 4 seconds" },
      { label: "Protection Rating", value: "IP54 Dust & Splash Resistant" },
    ],
    variants: [
      {
        id: "v-standard-kit",
        label: "Standard Kit with 12V Li-Ion Battery & Mount",
        skuSuffix: "STD",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: false,
    availability: "Inquire for Availability",
    unit: "Set",
    isSampleData: true,
  },

  // ── CONSTRUCTION CHEMICALS ────────────────────────────────────────────────
  {
    id: "prod-015",
    slug: "keraflex-maxi-s1-deformable-tile-adhesive",
    name: "Keraflex Maxi S1 Deformable Large-Format Tile Adhesive",
    brand: "MAPEI",
    brandSlug: "mapei",
    category: "Chemicals & Tapes",
    categorySlug: "construction-chemicals",
    sku: "AF-CHM-701",
    shortDescription:
      "C2TES1 polymer-modified cementitious adhesive with no vertical slip and extended open time for porcelain slabs.",
    description:
      "High-performance deformable adhesive formulated specifically for large-format porcelain slabs, natural stone, and exterior facades. Low-dust technology improves jobsite air quality while permitting adhesive beds up to 15 mm.",
    images: ["/images/cat-chemicals.webp"],
    specifications: [
      { label: "Classification", value: "EN 12004 — C2TES1" },
      { label: "Bed Thickness", value: "Up to 15 mm" },
      { label: "Open Time", value: "> 30 minutes" },
      { label: "Pot Life", value: "Over 8 hours" },
      { label: "Packaging", value: "25 kg Moisture-Resistant Bag" },
      { label: "Application", value: "Interior & Exterior Walls / Floors" },
    ],
    variants: [
      {
        id: "v-white-25kg",
        label: "White — 25 kg Bag",
        skuSuffix: "WHT-25",
        finish: "White",
      },
      {
        id: "v-grey-25kg",
        label: "Grey — 25 kg Bag",
        skuSuffix: "GRY-25",
        finish: "Grey",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: true,
    availability: "Project Supply",
    unit: "25 kg Bag",
    isSampleData: true,
  },
  {
    id: "prod-016",
    slug: "mapelastic-smart-flexible-waterproofing-membrane",
    name: "Mapelastic Smart 2-Component Waterproofing Membrane",
    brand: "MAPEI",
    brandSlug: "mapei",
    category: "Chemicals & Tapes",
    categorySlug: "construction-chemicals",
    sku: "AF-CHM-709",
    shortDescription:
      "Crack-bridging flexible cementitious membrane for wet areas, balconies, swimming pools, and water tanks.",
    description:
      "Two-component high-elasticity waterproofing mortar applied by brush or roller. Maintains flexibility even at sub-zero temperatures and resists UV rays, chlorides, and carbonation.",
    images: ["/images/cat-chemicals.webp"],
    specifications: [
      { label: "Compliance", value: "EN 14891 / EN 1504-2" },
      { label: "Crack-Bridging", value: "> 2 mm" },
      { label: "Kit Size", value: "30 kg Set (20 kg Powder + 10 kg Liquid)" },
      { label: "Consumption", value: "Approx. 1.6 kg/m² per mm thickness" },
      { label: "Waiting Time Before Tiling", value: "24 – 48 hours" },
    ],
    variants: [
      {
        id: "v-30kg-set",
        label: "30 kg Complete 2-Part Kit",
        skuSuffix: "30KG",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: false,
    availability: "Project Supply",
    unit: "30 kg Set",
    isSampleData: true,
  },

  // ── PAINTS & ACCESSORIES ──────────────────────────────────────────────────
  {
    id: "prod-017",
    slug: "fenomastic-wonderwall-silk-matte-interior-paint",
    name: "Fenomastic Architectural Silk-Matte Interior Emulsion",
    brand: "Jotun",
    brandSlug: "jotun",
    category: "Paints & Accessories",
    categorySlug: "paints-accessories",
    sku: "AF-PNT-801",
    shortDescription:
      "Ultra-low VOC washable matte architectural wall coating with superior color accuracy and stain resistance.",
    description:
      "Engineered for high-traffic architectural interiors that demand a refined, non-reflective matte finish without sacrificing washability. Virtually odor-free with certified indoor air quality compliance.",
    images: ["/images/cat-paints.webp"],
    specifications: [
      { label: "Finish", value: "Architectural Rich Matte" },
      { label: "VOC Content", value: "Ultra-Low VOC (< 10 g/L)" },
      { label: "Theoretical Spreading Rate", value: "10 – 12 m²/L per coat" },
      { label: "Dry to Recoat", value: "2 hours @ 23°C" },
      { label: "Pack Sizes", value: "3.6 L / 18 L Pail" },
    ],
    variants: [
      {
        id: "v-36l-ivory",
        label: "3.6 L — Warm Ivory Base",
        skuSuffix: "36L-IVR",
        size: "3.6 L",
      },
      {
        id: "v-18l-ivory",
        label: "18 L Project Pail — Warm Ivory Base",
        skuSuffix: "18L-IVR",
        size: "18 L",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: true,
    availability: "Available to Order",
    unit: "Pail",
    isSampleData: true,
  },
  {
    id: "prod-018",
    slug: "mineral-limewash-architectural-wall-finish",
    name: "Mineral Limewash Textured Architectural Finish",
    brand: "Jotun",
    brandSlug: "jotun",
    category: "Paints & Accessories",
    categorySlug: "paints-accessories",
    sku: "AF-PNT-806",
    shortDescription:
      "Breathable mineral-based decorative coating delivering authentic plaster depth and organic tonal movement.",
    description:
      "Formulated with natural mineral pigments to create tactile, matte architectural surfaces reminiscent of hand-troweled Mediterranean limestone. Ideal for feature walls, lobbies, and hospitality suites.",
    images: ["/images/cat-paints.webp", "/images/hero-architecture.webp"],
    specifications: [
      { label: "Finish", value: "Natural Mineral Matte Texture" },
      { label: "Application Tool", value: "Wide natural-bristle limewash brush" },
      { label: "Breathability", value: "High vapor permeability" },
      { label: "Pack Size", value: "4 L / 15 L" },
    ],
    variants: [
      {
        id: "v-4l-sand",
        label: "4 L — Warm Limestone",
        skuSuffix: "4L-LMS",
        finish: "Warm Limestone",
      },
      {
        id: "v-4l-sage",
        label: "4 L — Architectural Olive Stone",
        skuSuffix: "4L-OLV",
        finish: "Architectural Olive Stone",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: false,
    availability: "Inquire for Availability",
    unit: "Bucket",
    isSampleData: true,
  },

  // ── BATHROOM ACCESSORIES ──────────────────────────────────────────────────
  {
    id: "prod-019",
    slug: "essential-pvd-bronze-towel-rail-600mm",
    name: "Essential 600mm Architectural Towel Rail — PVD Bronze",
    brand: "GROHE",
    brandSlug: "grohe",
    category: "Bathroom Accessories",
    categorySlug: "bathroom-accessories",
    sku: "AF-BTH-901",
    shortDescription:
      "Solid brass wall-mounted towel bar with concealed rosettes and corrosion-resistant brushed warm bronze finish.",
    description:
      "Designed to pair seamlessly with PVD bronze sanitaryware and architectural ironmongery. Concealed mounting plate ensures clean visual lines against stone, porcelain, or microcement walls.",
    images: ["/images/cat-bathroom-acc.webp", "/images/cat-sanitaryware.webp"],
    specifications: [
      { label: "Length", value: "600 mm (Usable 554 mm)" },
      { label: "Material", value: "Solid Brass" },
      { label: "Finish", value: "PVD Brushed Warm Bronze" },
      { label: "Fixings", value: "Concealed stainless steel wall anchors included" },
    ],
    variants: [
      {
        id: "v-600-brz",
        label: "600 mm — Brushed Warm Bronze",
        skuSuffix: "600-BRZ",
        finish: "Brushed Warm Bronze",
        size: "600 mm",
      },
      {
        id: "v-600-blk",
        label: "600 mm — Matte Black",
        skuSuffix: "600-BLK",
        finish: "Matte Black",
        size: "600 mm",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: false,
    availability: "Available to Order",
    unit: "Piece",
    isSampleData: true,
  },
  {
    id: "prod-020",
    slug: "recessed-wall-robe-hook-and-dispenser-suite",
    name: "Minimalist Wall-Mounted Soap Dispenser & Robe Hook Set",
    brand: "GROHE",
    brandSlug: "grohe",
    category: "Bathroom Accessories",
    categorySlug: "bathroom-accessories",
    sku: "AF-BTH-907",
    shortDescription:
      "Coordinated hospitality-grade frosted glass dispenser and solid brass robe hook in PVD brushed bronze.",
    description:
      "Eliminates countertop clutter while maintaining architectural continuity across residential master baths and hotel suites. Features anti-theft concealed lock screw and smooth pump mechanism.",
    images: ["/images/cat-bathroom-acc.webp"],
    specifications: [
      { label: "Dispenser Capacity", value: "160 ml" },
      { label: "Vessel Material", value: "Acid-Etched Frosted Glass" },
      { label: "Bracket & Hook", value: "Solid Brass with PVD Finish" },
      { label: "Mounting", value: "Concealed Wall-Mount" },
    ],
    variants: [
      {
        id: "v-set-brz",
        label: "Complete Set — Brushed Bronze",
        skuSuffix: "SET-BRZ",
        finish: "Brushed Bronze",
      },
      {
        id: "v-set-grf",
        label: "Complete Set — Brushed Graphite",
        skuSuffix: "SET-GRF",
        finish: "Brushed Graphite",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: false,
    availability: "Inquire for Availability",
    unit: "Set",
    isSampleData: true,
  },

  // ── SAFETY EQUIPMENT ──────────────────────────────────────────────────────
  {
    id: "prod-021",
    slug: "securefit-vented-industrial-safety-helmet",
    name: "SecureFit X5000 Vented Industrial Safety Helmet",
    brand: "3M Safety",
    brandSlug: "3m-safety",
    category: "Safety Equipment",
    categorySlug: "safety-equipment",
    sku: "AF-SAF-951",
    shortDescription:
      "EN 397 / EN 12492 certified climbing-style site helmet with 6-point ratchet suspension and UV indicator.",
    description:
      "Engineered for commercial construction sites and work-at-height operations. Features pressure-diffusion ratchet harness for all-day comfort, magnetic chinstrap buckle, and integrated accessory slots for visors and earmuffs.",
    images: ["/images/cat-safety.webp"],
    specifications: [
      { label: "Certification", value: "EN 397 & EN 12492 Dual-Mode" },
      { label: "Shell Material", value: "UV-Stabilized ABS" },
      { label: "Suspension", value: "6-Point Pressure-Diffusion Ratchet" },
      { label: "Weight", value: "451 g" },
      { label: "Temperature Rating", value: "-30°C to +50°C" },
    ],
    variants: [
      {
        id: "v-charcoal",
        label: "Matte Charcoal",
        skuSuffix: "CHR",
        finish: "Matte Charcoal",
      },
      {
        id: "v-white",
        label: "Site White",
        skuSuffix: "WHT",
        finish: "Site White",
      },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: false,
    availability: "Project Supply",
    unit: "Piece",
    isSampleData: true,
  },
  {
    id: "prod-022",
    slug: "cut-resistant-nitrile-site-work-gloves",
    name: "Precision Cut-Level D Nitrile-Coated Work Gloves",
    brand: "3M Safety",
    brandSlug: "3m-safety",
    category: "Safety Equipment",
    categorySlug: "safety-equipment",
    sku: "AF-SAF-958",
    shortDescription:
      "EN 388 Cut Level D breathable HPPE liner gloves with micro-foam nitrile grip for glass, metal, and masonry handling.",
    description:
      "Balances high cut and abrasion resistance with tactile fingertip dexterity for handling sharp porcelain slabs, sheet metal, and architectural hardware on active project sites.",
    images: ["/images/cat-safety.webp"],
    specifications: [
      { label: "Standard", value: "EN 388:2016 (4X43D)" },
      { label: "Liner", value: "15-Gauge Breathable HPPE / Steel Fiber" },
      { label: "Palm Coating", value: "Micro-Foam Nitrile (Oil & Dry Grip)" },
      { label: "Pack Unit", value: "Pack of 12 Pairs" },
    ],
    variants: [
      { id: "v-size-m", label: "Size 8 (Medium) — 12-Pair Pack", skuSuffix: "M-12" },
      { id: "v-size-l", label: "Size 9 (Large) — 12-Pair Pack", skuSuffix: "L-12" },
      { id: "v-size-xl", label: "Size 10 (XL) — 12-Pair Pack", skuSuffix: "XL-12" },
    ],
    price: null,
    priceLabel: "Request Price",
    featured: false,
    availability: "Project Supply",
    unit: "Pack (12 Pairs)",
    isSampleData: true,
  },
];

export const SAMPLE_PRODUCTS: Product[] = [
  ...CORE_SAMPLE_PRODUCTS,
  ...STG_EXTENDED_PRODUCTS,
].map((product) => {
  const uniquePrimary = `/images/products/${product.slug}.webp`;
  return {
    ...product,
    images: [
      uniquePrimary,
      ...product.images.filter((img) => img !== uniquePrimary),
    ],
  };
});
