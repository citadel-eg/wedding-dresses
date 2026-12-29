export type DressCategory = "soiree" | "wedding";
export type BranchCategory = "soiree" | "wedding" | "tailoring";

export interface CatalogBranch {
  id: string;
  slug: string;
  name: string;
  short_name: string;
  city: string;
  category: BranchCategory;
  address: string;
  phone: string;
  whatsapp: string;
  hours: string;
  google_maps_url: string;
  lat?: number | null;
  lng?: number | null;
  is_active?: boolean;
  created_at?: string;
}

export interface Dress {
  id: string;
  code: string;
  name: string;
  category: DressCategory;
  description: string;
  weight_min: number;
  weight_max: number;
  price: number;
  stand?: string;
  hanger?: string;
  branch_id: string;
  images: string[];
  is_active: boolean;
  created_at: string;
  branch: CatalogBranch;
}

export interface WeightRangeOption {
  id: string;
  label: string;
  min: number;
  max: number;
}

export const WEIGHT_RANGES: WeightRangeOption[] = [
  { id: "40-49", label: "من 40 إلى 49 كجم", min: 40, max: 49 },
  { id: "50-59", label: "من 50 إلى 59 كجم", min: 50, max: 59 },
  { id: "60-69", label: "من 60 إلى 69 كجم", min: 60, max: 69 },
  { id: "70-79", label: "من 70 إلى 79 كجم", min: 70, max: 79 },
  { id: "80-89", label: "من 80 إلى 89 كجم", min: 80, max: 89 },
  { id: "90-99", label: "من 90 إلى 99 كجم", min: 90, max: 99 },
];

export type PriceSort = "default" | "price_asc" | "price_desc";
