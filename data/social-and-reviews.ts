/**
 * DEMO SOCIAL & REVIEW CONTENT
 * ---------------------------------------------------------------------------
 * Replace `DEMO_INSTAGRAM_POSTS` and `DEMO_CLIENT_REVIEWS` with live content
 * from your Instagram account, CMS, or verified Google/client reviews whenever
 * ready. All UI components read strictly from this file.
 */

export interface InstagramPost {
  id: string;
  handle: string;
  image: string;
  caption: string;
  location: string;
  categoryTag: string;
  dateLabel: string;
  postUrl: string;
  isDemoData: boolean;
}

export interface ClientReview {
  id: string;
  reviewerName: string;
  role: string;
  company: string;
  location: string;
  projectType: string;
  rating: number;
  quote: string;
  dateLabel: string;
  isDemoData: boolean;
}

export const ALFAIHA_INSTAGRAM_HANDLE = "@alfaiha.materials";
export const ALFAIHA_INSTAGRAM_URL = "https://instagram.com/";

export const DEMO_INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: "ig-01",
    handle: ALFAIHA_INSTAGRAM_HANDLE,
    image: "/images/hero-architecture.webp",
    caption:
      "Morning light across our warm travertine and brushed bronze specification gallery. Curated material boards ready for studio consultations.",
    location: "ALFAIHA Showroom",
    categoryTag: "Showroom",
    dateLabel: "Demo Post · 2d",
    postUrl: ALFAIHA_INSTAGRAM_URL,
    isDemoData: true,
  },
  {
    id: "ig-02",
    handle: ALFAIHA_INSTAGRAM_HANDLE,
    image: "/images/hero-sanitaryware.webp",
    caption:
      "Concealed PVD brushed bronze basin mixers paired with honed limestone vanities for a private coastal villa handover.",
    location: "Villa Handover",
    categoryTag: "Sanitaryware",
    dateLabel: "Demo Post · 5d",
    postUrl: ALFAIHA_INSTAGRAM_URL,
    isDemoData: true,
  },
  {
    id: "ig-03",
    handle: ALFAIHA_INSTAGRAM_HANDLE,
    image: "/images/cat-hardware.webp",
    caption:
      "Tactile precision: solid brass architectural lever handles, 3D concealed hinges, and EN-certified mortise locksets.",
    location: "Ironmongery Desk",
    categoryTag: "Ironmongery",
    dateLabel: "Demo Post · 1w",
    postUrl: ALFAIHA_INSTAGRAM_URL,
    isDemoData: true,
  },
  {
    id: "ig-04",
    handle: ALFAIHA_INSTAGRAM_HANDLE,
    image: "/images/cat-tiles.webp",
    caption:
      "Comparing vein-cut Roman travertine porcelain slabs with matte basalt exterior pavers for seamless indoor-outdoor transitions.",
    location: "Material Library",
    categoryTag: "Tiles & Stone",
    dateLabel: "Demo Post · 2w",
    postUrl: ALFAIHA_INSTAGRAM_URL,
    isDemoData: true,
  },
  {
    id: "ig-05",
    handle: ALFAIHA_INSTAGRAM_HANDLE,
    image: "/images/cat-electricals.webp",
    caption:
      "Quiet ceilings and clean wall planes: deep-baffle anti-glare LED downlights alongside ultra-slim brushed aluminum switch plates.",
    location: "Lighting Studio",
    categoryTag: "Electricals",
    dateLabel: "Demo Post · 2w",
    postUrl: ALFAIHA_INSTAGRAM_URL,
    isDemoData: true,
  },
  {
    id: "ig-06",
    handle: ALFAIHA_INSTAGRAM_HANDLE,
    image: "/images/cat-bathroom-acc.webp",
    caption:
      "Finish continuity down to the final detail — matching brushed bronze towel rails, robe hooks, and honed stone dispensers.",
    location: "Hospitality Suite",
    categoryTag: "Bath Accessories",
    dateLabel: "Demo Post · 3w",
    postUrl: ALFAIHA_INSTAGRAM_URL,
    isDemoData: true,
  },
];

export const DEMO_CLIENT_REVIEWS: ClientReview[] = [
  {
    id: "rev-01",
    reviewerName: "Eng. Tariq Al-Harthi",
    role: "Principal Architect",
    company: "Studio Meridian Design",
    location: "Muscat",
    projectType: "Private Villa Package",
    rating: 5,
    quote:
      "Having sanitaryware, ironmongery, and porcelain samples organized by finish and technical specification saved our design team weeks during client sign-off.",
    dateLabel: "Demo Review",
    isDemoData: true,
  },
  {
    id: "rev-02",
    reviewerName: "Faisal Al-Mansoori",
    role: "Procurement Manager",
    company: "Al-Noor Contracting LLC",
    location: "Dubai",
    projectType: "Commercial Fit-Out",
    rating: 5,
    quote:
      "The enquiry-list quotation workflow is straightforward for our site engineers. We compile SKUs and quantities in minutes and receive clear itemized pricing.",
    dateLabel: "Demo Review",
    isDemoData: true,
  },
  {
    id: "rev-03",
    reviewerName: "Nadia Khoury",
    role: "Interior Design Director",
    company: "Atelier Khoury",
    location: "Doha",
    projectType: "Boutique Hospitality",
    rating: 5,
    quote:
      "Consistent PVD bronze finishes across mixers, towel rails, and door levers are difficult to source from one supplier. ALFAIHA made coordination effortless.",
    dateLabel: "Demo Review",
    isDemoData: true,
  },
  {
    id: "rev-04",
    reviewerName: "Rajesh Menon",
    role: "MEP Project Lead",
    company: "Gulf Technical Services",
    location: "Sharjah",
    projectType: "Residential Tower",
    rating: 5,
    quote:
      "From forged brass manifolds and angle valves to PTFE tapes and acoustic drainage pipes, every specification sheet matched our consultant submittals.",
    dateLabel: "Demo Review",
    isDemoData: true,
  },
  {
    id: "rev-05",
    reviewerName: "Khalid Bin Rashid",
    role: "Managing Partner",
    company: "Horizon Developments",
    location: "Riyadh",
    projectType: "Multi-Villa Compound",
    rating: 5,
    quote:
      "Reliable trade desk communication and complete coverage from site tools and waterproofing membranes right through to final bathroom finishes.",
    dateLabel: "Demo Review",
    isDemoData: true,
  },
  {
    id: "rev-06",
    reviewerName: "Sara Al-Balushi",
    role: "Homeowner",
    company: "Private Residence",
    location: "Muscat",
    projectType: "Home Renovation",
    rating: 5,
    quote:
      "Browsing the online catalogue before visiting the showroom helped us shortlist our washbasins, tiles, and lighting calmly with zero pressure.",
    dateLabel: "Demo Review",
    isDemoData: true,
  },
];
