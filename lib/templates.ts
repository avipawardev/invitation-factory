/**
 * Marathi Invitation Studio - Template Data Model & Registry
 */

export type TemplateCategory =
  | "wedding"
  | "engagement"
  | "grahapravesh"
  | "haldi"
  | "naming"
  | "video";

export interface TextField {
  id: string;
  label: string;
  placeholder: string;
  defaultValue: string;
  fontFamily: string;
  fontSize: number;
  color: string;
  x: number;
  y: number;
  maxWidth: number;
  lineHeight: number;
  textAlign: "left" | "center" | "right";
  isMarathi: boolean;
}

export interface PhotoSlot {
  id: string;
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  aspectRatio: number;
  maskType: "rect" | "circle" | "rounded";
  focalPoint: { x: number; y: number };
  borderWidth: number;
  borderColor: string;
  vignette: boolean;
}

export interface Template {
  id: string;
  category: TemplateCategory;
  name: string;
  nameEn: string;
  description: string;
  dimensions: { width: number; height: number };
  isPhotoEnabled: boolean;
  colorPalette: string[];
  background: {
    type: "solid" | "gradient" | "texture";
    value: string;
    texture?: string;
  };
  ornamentalBorder: {
    enabled: boolean;
    type: "swastik" | "paithani" | "temple" | "floral" | "minimal";
    color: string;
    thickness: number;
  };
  textFields: TextField[];
  photoSlots: PhotoSlot[];
  googleFonts: string[];
  previewImage: string;
  featured: boolean;
}

export const TEMPLATES: Template[] = [
  {
    id: "wedding-paithani-royal",
    category: "wedding",
    name: "पैठणी राजवाडा",
    nameEn: "Paithani Royal Wedding",
    description: "Royal Paithani-inspired wedding invitation with golden borders",
    dimensions: { width: 1080, height: 1080 },
    isPhotoEnabled: true,
    colorPalette: ["#F59E0B", "#7C2D12", "#FFFFFF", "#1E293B"],
    background: {
      type: "texture",
      value: "radial-gradient(circle at center, #fffbeb 0%, #fef3c7 100%)",
      texture: "paper",
    },
    ornamentalBorder: {
      enabled: true,
      type: "paithani",
      color: "#F59E0B",
      thickness: 8,
    },
    textFields: [],
    photoSlots: [],
    googleFonts: ["Tiro Devanagari Marathi", "Noto Sans Devanagari"],
    previewImage: "/templates/preview/wedding-paithani-royal.svg",
    featured: true,
  },
  {
    id: "wedding-puneri-simple",
    category: "wedding",
    name: "पुणेरी साधा",
    nameEn: "Puneri Simple Wedding",
    description: "Clean, elegant Puneri-style wedding invitation",
    dimensions: { width: 1080, height: 1080 },
    isPhotoEnabled: true,
    colorPalette: ["#1E293B", "#059669", "#FFFFFF", "#F8FAFC"],
    background: { type: "solid", value: "#FFFFFF" },
    ornamentalBorder: {
      enabled: true,
      type: "minimal",
      color: "#059669",
      thickness: 4,
    },
    textFields: [],
    photoSlots: [],
    googleFonts: ["Tiro Devanagari Marathi", "Noto Sans Devanagari"],
    previewImage: "/templates/preview/wedding-puneri-simple.svg",
    featured: true,
  },
  {
    id: "wedding-konkani-coastal",
    category: "wedding",
    name: "कोकणी समुद्र किनारा",
    nameEn: "Konkani Coastal Wedding",
    description: "Serene coastal-inspired wedding invitation with blue tones",
    dimensions: { width: 1080, height: 1080 },
    isPhotoEnabled: true,
    colorPalette: ["#0EA5E9", "#1E3A8A", "#FFFFFF", "#F0F9FF"],
    background: {
      type: "gradient",
      value: "linear-gradient(180deg, #F0F9FF 0%, #E0F2FE 100%)",
    },
    ornamentalBorder: {
      enabled: true,
      type: "floral",
      color: "#0EA5E9",
      thickness: 6,
    },
    textFields: [],
    photoSlots: [],
    googleFonts: ["Tiro Devanagari Marathi", "Noto Sans Devanagari"],
    previewImage: "/templates/preview/wedding-konkani-coastal.svg",
    featured: false,
  },
  {
    id: "engagement-sweet-pink",
    category: "engagement",
    name: "साखरपुडा गुलाबी",
    nameEn: "Sweet Pink Engagement",
    description: "Elegant engagement invitation with soft pink tones",
    dimensions: { width: 1080, height: 1080 },
    isPhotoEnabled: true,
    colorPalette: ["#F472B6", "#9D174D", "#FFFFFF", "#FDF2F8"],
    background: { type: "solid", value: "#FDF2F8" },
    ornamentalBorder: {
      enabled: true,
      type: "floral",
      color: "#F472B6",
      thickness: 5,
    },
    textFields: [],
    photoSlots: [],
    googleFonts: ["Tiro Devanagari Marathi", "Noto Sans Devanagari"],
    previewImage: "/templates/preview/engagement-sweet-pink.svg",
    featured: false,
  },
  {
    id: "grahapravesh-sacred-green",
    category: "grahapravesh",
    name: "गृहप्रवेश हरित",
    nameEn: "Sacred Green Grahapravesh",
    description: "Housewarming invitation with sacred motifs and blessings",
    dimensions: { width: 1080, height: 1080 },
    isPhotoEnabled: true,
    colorPalette: ["#059669", "#14532D", "#FFFFFF", "#F0FDF4"],
    background: { type: "solid", value: "#F0FDF4" },
    ornamentalBorder: {
      enabled: true,
      type: "temple",
      color: "#059669",
      thickness: 6,
    },
    textFields: [],
    photoSlots: [],
    googleFonts: ["Tiro Devanagari Marathi", "Noto Sans Devanagari"],
    previewImage: "/templates/preview/grahapravesh-sacred-green.svg",
    featured: false,
  },
  {
    id: "haldi-turmeric-joy",
    category: "haldi",
    name: "हळद आनंद",
    nameEn: "Turmeric Joy Haldi",
    description: "Joyful Haldi ceremony invitation with turmeric yellow",
    dimensions: { width: 1080, height: 1080 },
    isPhotoEnabled: true,
    colorPalette: ["#FACC15", "#CA8A04", "#FFFFFF", "#FEFCE8"],
    background: {
      type: "gradient",
      value: "linear-gradient(180deg, #FEFCE8 0%, #FEF08A 100%)",
    },
    ornamentalBorder: {
      enabled: true,
      type: "floral",
      color: "#FACC15",
      thickness: 6,
    },
    textFields: [],
    photoSlots: [],
    googleFonts: ["Tiro Devanagari Marathi", "Noto Sans Devanagari"],
    previewImage: "/templates/preview/haldi-turmeric-joy.svg",
    featured: false,
  },
  {
    id: "naming-pastel-tender",
    category: "naming",
    name: "बरस कोमल",
    nameEn: "Tender Pastel Naming",
    description: "Baby naming ceremony with soft pastel colors",
    dimensions: { width: 1080, height: 1080 },
    isPhotoEnabled: true,
    colorPalette: ["#FBCFE8", "#BE185D", "#FFFFFF", "#FDF2F8"],
    background: { type: "solid", value: "#FDF2F8" },
    ornamentalBorder: {
      enabled: true,
      type: "floral",
      color: "#FBCFE8",
      thickness: 5,
    },
    textFields: [],
    photoSlots: [],
    googleFonts: ["Tiro Devanagari Marathi", "Noto Sans Devanagari"],
    previewImage: "/templates/preview/naming-pastel-tender.svg",
    featured: false,
  },
];

export function getTemplateById(id: string): Template | undefined {
  return TEMPLATES.find((t) => t.id === id);
}

export function getTemplatesByCategory(category: TemplateCategory): Template[] {
  return TEMPLATES.filter((t) => t.category === category);
}

export function getFeaturedTemplates(): Template[] {
  return TEMPLATES.filter((t) => t.featured);
}

export function getPhotoEnabledTemplates(): Template[] {
  return TEMPLATES.filter((t) => t.isPhotoEnabled);
}

export function getTemplateCategories(): { id: TemplateCategory; name: string; nameEn: string }[] {
  return [
    { id: "wedding", name: "मराठी लग्न", nameEn: "Marathi Wedding" },
    { id: "engagement", name: "साखरपुडा", nameEn: "Engagement / Sakharpuda" },
    { id: "grahapravesh", name: "गृहप्रवेश", nameEn: "Grahapravesh" },
    { id: "haldi", name: "हळद-कुंकू", nameEn: "Haldi-Kumkum" },
    { id: "naming", name: "बरस / नामकरण", nameEn: "Naming / Barse" },
    { id: "video", name: "वीडियो निमंत्रण", nameEn: "Video Invitations" },
  ];
}

export const TEMPLATE_STATS = {
  total: TEMPLATES.length,
  photoEnabled: TEMPLATES.filter((t) => t.isPhotoEnabled).length,
  byCategory: Object.fromEntries(
    ["wedding", "engagement", "grahapravesh", "haldi", "naming", "video"].map(
      (cat) => [cat, TEMPLATES.filter((t) => t.category === cat).length]
    )
  ),
};
