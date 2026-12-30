import {
  Wrench,
  Layers,
  Grid,
  Armchair,
  Settings,
  ShieldCheck,
  Ruler,
  Clock,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export const expertiseShowcase = [
  {
    id: "chair-installation",
    badge: "Seating Installation",
    title: "Cinema & Auditorium",
    titleAccent: "Chair Installation",
    description:
      "Complete end-to-end seating installation for multiplexes, auditoriums, conference halls, and home theaters—with accurate row spacing, floor anchoring, and acoustic comfort.",
    image: "/expertise/f_1.png",
    fallbackImage:
      "https://placehold.co/900x650/04122b/d4a64a?text=Chair+Installation",
    points: [
      "Laser-aligned row & aisle spacing",
      "Heavy-duty floor & riser anchoring",
      "Multiplex, Recliner & Auditorium models",
      "Quick on-site fitment & finishing",
    ],
    stats: { label: "Models", value: "R 001 – R 016" },
    imagePosition: "left",
  },
  {
    id: "steel-fabrication",
    badge: "Fabrication Work",
    title: "Precision-Driven",
    titleAccent: "Steel Fabrication Work",
    description:
      "Precision-driven steel fabrication for auditoriums and cinema spaces, ensuring structural strength, design accuracy, and long-term durability.",
    image: "/expertise/f_1.png",
    fallbackImage:
      "https://placehold.co/900x650/0a1f44/f0c96c?text=Steel+Fabrication+Work",
    points: [
      "Structural Steel Framework",
      "Ceiling Support & Grid Systems",
      "Mezzanine & Platform Work",
      "Seating Structure & Riser Frames",
    ],
    stats: { label: "Strength", value: "100% Custom" },
    imagePosition: "right",
  },
];

export const fabricationScopes = [
  {
    id: "structural-steel",
    title: "Structural Steel Framework",
    shortDesc:
      "Heavy-duty steel framing engineered for cinema halls, auditoriums, and large spans.",
    details:
      "Precision-cut primary and secondary steel members designed to carry seating loads, acoustic walls, and long-term hall operations.",
    icon: Wrench,
  },
  {
    id: "ceiling-grid",
    title: "Ceiling Support & Grid Systems",
    shortDesc:
      "Balanced suspension grids for acoustic panels, lighting trusses, and cinema fixtures.",
    details:
      "Vibration-free overhead support grids planned alongside HVAC ducts and sound systems for clean auditorium finishes.",
    icon: Grid,
  },
  {
    id: "mezzanine-platform",
    title: "Mezzanine & Platform Work",
    shortDesc:
      "Multi-level platforms and stepped decks for VIP lounges, recliners, and aisles.",
    details:
      "Custom elevated decks and access structures engineered for safe crowd movement and clear sightlines.",
    icon: Layers,
  },
  {
    id: "seating-riser",
    title: "Seating Structure & Riser Frames",
    shortDesc:
      "Accurate stepped risers and anchoring frames for uniform row elevation.",
    details:
      "Laser-aligned riser profiles that ensure unobstructed screen viewing across standard, balcony, and recliner rows.",
    icon: Armchair,
  },
  {
    id: "custom-fabrication",
    title: "Custom Fabrication as per Project Needs",
    shortDesc:
      "Site-specific steel modifications, brackets, and bespoke mounting solutions.",
    details:
      "Tailored fabrication based on civil drawings, slope geometry, and hall capacity requirements.",
    icon: Settings,
  },
];

export const expertiseHighlights = [
  { label: "High Structural Strength", icon: ShieldCheck },
  { label: "Precision Engineering", icon: Ruler },
  { label: "Project-Specific Fabrication", icon: Sparkles },
  { label: "Timely Execution", icon: Clock },
];

export const chairInstallationSteps = [
  "Site layout & screen sightline check",
  "Row marking & floor/riser drilling",
  "Seat base & steel leg anchoring",
  "Cushion, armrest & cup-holder fitment",
  "Final alignment & comfort inspection",
];

export const checkIcon = CheckCircle2;