import type { Category } from "@/types/catalogue";

export const CATEGORIES: Category[] = [
  {
    id: "cat-sanitaryware",
    name: "Sanitaryware",
    slug: "sanitaryware",
    shortDescription:
      "Angle valves, bidet sprays, mixers, taps, floor drains, flexible hoses, basins, and cisterns.",
    description:
      "Complete architectural sanitaryware portfolio including concealed mixers, taps and cocks, angle valves, bidet sprays, flexible and shower hoses, floor drains, valves, ceramic basins, and concealed WC systems.",
    image: "/images/cat-sanitaryware.webp",
    featured: true,
    displayOrder: 1,
  },
  {
    id: "cat-ironmongery",
    name: "Ironmongery",
    slug: "ironmongery",
    shortDescription:
      "Door handles, hydraulic door closers, Euro security cylinders, padlocks, and concealed hinges.",
    description:
      "Precision architectural ironmongery including solid brass lever handles, EN-certified overhead door closers, anti-snap Euro cylinders, heavy-duty brass padlocks, mortise sashlocks, and 3D concealed hinges.",
    image: "/images/cat-hardware.webp",
    featured: true,
    displayOrder: 2,
  },
  {
    id: "cat-hardware",
    name: "Hardware",
    slug: "hardware",
    shortDescription:
      "Construction nails, structural screws, UV shade nets, and heavy-duty tarpaulins.",
    description:
      "Essential site and structural hardware including concrete and framing nails, hardened drywall and timber screws, UV-stabilized agricultural and site shade nets, and waterproof reinforced tarpaulins.",
    image: "/images/cat-hardware.webp",
    featured: true,
    displayOrder: 3,
  },
  {
    id: "cat-tools",
    name: "Hand & Site Tools",
    slug: "tools",
    shortDescription:
      "Cutting, fastening, finishing, measuring, layout, striking, gardening tools, ladders, buckets & wheelbarrows.",
    description:
      "Full range of contractor-grade hand and site tools: cutting tools, fastening wrenches, plastering finishing tools, measuring tapes, layout tools, striking hammers, gardening implements, aluminum ladders, heavy-duty buckets, and steel wheelbarrows.",
    image: "/images/cat-power-tools.webp",
    featured: true,
    displayOrder: 4,
  },
  {
    id: "cat-electricals",
    name: "Electricals",
    slug: "electricals",
    shortDescription:
      "Architectural lighting, ceiling & exhaust fans, water booster pumps, and modular switches.",
    description:
      "Engineered electrical and electro-mechanical essentials including anti-glare LED lighting, low-noise ceiling and exhaust fans, domestic and commercial water pumps, and architectural wiring accessories.",
    image: "/images/cat-electricals.webp",
    featured: true,
    displayOrder: 5,
  },
  {
    id: "cat-chemicals",
    name: "Chemicals & Tapes",
    slug: "construction-chemicals",
    shortDescription:
      "Silicone sealants, masking tapes, PTFE thread tapes, pipe wrapping tapes, adhesives & waterproofing.",
    description:
      "Technical construction chemicals and industrial tapes: neutral architectural silicone sealants, clean-release masking tapes, high-density PTFE tapes, anti-corrosion pipe wrapping tapes, deformable tile adhesives, and waterproofing membranes.",
    image: "/images/cat-chemicals.webp",
    featured: true,
    displayOrder: 6,
  },
  {
    id: "cat-safety-equipment",
    name: "Safety Equipment",
    slug: "safety-equipment",
    shortDescription:
      "Head protection helmets, cut-resistant hand protection gloves, and S3 steel-toe foot protection.",
    description:
      "EN-certified personal protective equipment covering head protection, cut-resistant hand protection, and steel-toe safety footwear for commercial construction crews and MEP installers.",
    image: "/images/cat-safety.webp",
    featured: true,
    displayOrder: 7,
  },
  {
    id: "cat-power-tools",
    name: "Power Tools",
    slug: "power-tools",
    shortDescription:
      "Brushless cordless drills, rotary hammers, angle grinders, and 360° green laser levels.",
    description:
      "Jobsite-tested cordless and corded power tools, heavy-duty angle grinders, and precision laser measurement instruments built for contractors and architectural fit-out teams.",
    image: "/images/cat-power-tools.webp",
    featured: true,
    displayOrder: 8,
  },
  {
    id: "cat-plumbing",
    name: "Plumbing",
    slug: "plumbing",
    shortDescription:
      "PPR/PEX manifolds, brass compression fittings, isolation valves, and silent drainage systems.",
    description:
      "Commercial-grade potable water distribution manifolds, solid brass fittings, and mineral-reinforced acoustic drainage piping built for residential towers and villas.",
    image: "/images/cat-plumbing.webp",
    featured: false,
    displayOrder: 9,
  },
  {
    id: "cat-tiles-flooring",
    name: "Tiles & Flooring",
    slug: "tiles-flooring",
    shortDescription:
      "Large-format porcelain slabs, honed travertine finishes, and 20mm exterior pavers.",
    description:
      "Rectified architectural porcelain tiles, vein-cut travertine-effect large-format slabs, and slip-resistant 20mm exterior landscape pavers.",
    image: "/images/cat-tiles.webp",
    featured: false,
    displayOrder: 10,
  },
  {
    id: "cat-paints-accessories",
    name: "Paints & Accessories",
    slug: "paints-accessories",
    shortDescription:
      "Low-VOC architectural emulsions, mineral limewash, rollers, brushes, and painting tools.",
    description:
      "Washable matte interior emulsions, textured mineral limewash finishes, and professional architectural painting tools and roller kits.",
    image: "/images/cat-paints.webp",
    featured: false,
    displayOrder: 11,
  },
  {
    id: "cat-bathroom-accessories",
    name: "Bathroom Accessories",
    slug: "bathroom-accessories",
    shortDescription:
      "Coordinated PVD bronze towel rails, recessed robe hooks, and frosted glass dispensers.",
    description:
      "PVD-finished bathroom fittings engineered to coordinate seamlessly with architectural mixers, available in brushed bronze, matte black, and brushed graphite.",
    image: "/images/cat-bathroom-acc.webp",
    featured: false,
    displayOrder: 12,
  },
];
