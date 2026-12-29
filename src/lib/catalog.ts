import { getSupabaseClient } from "@/lib/supabase";
import type { CatalogBranch, Dress } from "@/types/catalog";

// Fallback seed data matching supabase/seed.sql (used only until Supabase env keys are configured)
export const FALLBACK_BRANCHES: CatalogBranch[] = [
  {
    id: "b0",
    slug: "almshaya-soiree",
    name: "فرع المشاية",
    short_name: "المشاية، المنصورة",
    city: "المنصورة",
    category: "soiree",
    address: "المنصورة، شارع المشاية السفلية أمام مسجد الصديق",
    phone: "01019008692",
    whatsapp: "201019008692",
    hours: "يومياً من 1م حتى 10 م",
    google_maps_url: "https://maps.app.goo.gl/Uydy3k1E4w2tTrDi9?g_st=ic",
    lat: 31.0425,
    lng: 31.378,
  },
  {
    id: "b1",
    slug: "portsaid-soiree",
    name: "فرع شارع بورسعيد",
    short_name: "شارع بورسعيد، المنصورة",
    city: "المنصورة",
    category: "soiree",
    address: "شارع بورسعيد، المنصورة",
    phone: "01044614404",
    whatsapp: "201044614404",
    hours: "يومياً من 1م حتى 10 م",
    google_maps_url: "https://maps.app.goo.gl/sYrDg4BH3FkC7mMEA?g_st=ipc",
    lat: 31.046,
    lng: 31.384,
  },
  {
    id: "b2",
    slug: "secondlook-soiree",
    name: "فرع سيكند لوك",
    short_name: "سيكند لوك، المنصورة",
    city: "المنصورة",
    category: "soiree",
    address: "شارع الجمهورية بجوار بوابة القرية الأولمبية، المنصورة",
    phone: "01020239266",
    whatsapp: "201020239266",
    hours: "يومياً من 1م حتى 10 م",
    google_maps_url: "https://maps.app.goo.gl/Wcu4ya1miijiA1aNA?g_st=ipc",
    lat: 31.041,
    lng: 31.356,
  },
  {
    id: "b3",
    slug: "cairo-soiree",
    name: "فرع التجمع الخامس",
    short_name: "التجمع الخامس، القاهرة",
    city: "القاهرة",
    category: "soiree",
    address: "النرجس ٦، شارع كعب بن مالك، فيلا ٦١",
    phone: "01070002203",
    whatsapp: "201070002203",
    hours: "يومياً من 1م حتى 10 م",
    google_maps_url: "https://maps.app.goo.gl/dXrJasfAezJtFFnS8?g_st=ipc",
    lat: 30.015,
    lng: 31.458,
  },
  {
    id: "b4",
    slug: "almshaya-vip-wedding",
    name: "فرع المشاية VIP",
    short_name: "المشاية VIP، المنصورة",
    city: "المنصورة",
    category: "wedding",
    address: "المشاية السفلية أمام مسجد الصديق، المنصورة",
    phone: "01030107299",
    whatsapp: "201030107299",
    hours: "يومياً من 1م حتى 10 م",
    google_maps_url: "https://maps.app.goo.gl/Uydy3k1E4w2tTrDi9?g_st=ic",
    lat: 31.0425,
    lng: 31.378,
  },
  {
    id: "b5",
    slug: "almshaya-2-wedding",
    name: "فرع المشاية ٢",
    short_name: "المشاية ٢، المنصورة",
    city: "المنصورة",
    category: "wedding",
    address: "المشاية السفلية أمام مسجد الصديق بجانب فرع الزفاف VIP",
    phone: "01014951153",
    whatsapp: "201014951153",
    hours: "يومياً من 1م حتى 10 م",
    google_maps_url: "https://maps.app.goo.gl/Uydy3k1E4w2tTrDi9?g_st=ic",
    lat: 31.0424,
    lng: 31.3781,
  },
  {
    id: "b6",
    slug: "cairo-wedding",
    name: "فرع التجمع الخامس زفاف",
    short_name: "التجمع الخامس، القاهرة",
    city: "القاهرة",
    category: "wedding",
    address: "التجمع الخامس، النرجس ٦، شارع كعب بن مالك، فيلا ٦",
    phone: "01070002203",
    whatsapp: "201070002203",
    hours: "يومياً من 1م حتى 10 م",
    google_maps_url: "https://maps.app.goo.gl/dXrJasfAezJtFFnS8?g_st=ipc",
    lat: 30.015,
    lng: 31.458,
  },
  {
    id: "b7",
    slug: "zagazig-wedding",
    name: "فرع طلبة عويضة",
    short_name: "طلبة عويضة، الزقازيق",
    city: "الزقازيق",
    category: "wedding",
    address: "آخر شارع طلبة عويضة بعد قباني فوق صيدلية عامر، الزقازيق",
    phone: "01014227646",
    whatsapp: "201014227646",
    hours: "يومياً من 1م حتى 10 م",
    google_maps_url: "https://maps.app.goo.gl/RYChuEq58R6yphff8?g_st=ic",
    lat: 30.5877,
    lng: 31.493,
    is_active: true,
  },
  {
    id: "b8",
    slug: "portsaid-tailoring",
    name: "فرع شارع بورسعيد تفصيل",
    short_name: "شارع بورسعيد، المنصورة",
    city: "المنصورة",
    category: "tailoring",
    address: "شارع بورسعيد أمام الجمعية الشرعية بجوار توكيل راية، المنصورة",
    phone: "+20 1005152373",
    whatsapp: "201005152373",
    hours: "يومياً من 1م حتى 10 م",
    google_maps_url: "https://maps.app.goo.gl/Nns8Xb3gSeKsVSidA?g_st=ic",
    lat: 31.04,
    lng: 31.38,
    is_active: true,
  },
];

const branchBySlug = new Map(FALLBACK_BRANCHES.map((b) => [b.slug, b]));

export const FALLBACK_DRESSES: Dress[] = [
  {
    id: "wd-1042",
    code: "WD-1042",
    name: "ساتان زمردي",
    category: "soiree",
    description:
      "فستان ساتان أخضر بكتفين مكشوفين ودرابيه عند الخصر. التنورة واسعة بانسيابية وبتنسدل لحد الأرض.",
    weight_min: 55,
    weight_max: 65,
    price: 3200,
    branch_id: "b0",
    images: ["/images/1.webp", "/images/branches/1.webp", "/images/1.webp"],
    is_active: true,
    created_at: "2026-01-01T00:00:00Z",
    branch: branchBySlug.get("almshaya-soiree")!,
  },
  {
    id: "wd-1043",
    code: "WD-1043",
    name: "شيفون وردي",
    category: "soiree",
    description:
      "فستان شيفون وردي ناعم بقصة أنثوية انسيابية وتفاصيل رقيقة عند الأكتاف والخصر.",
    weight_min: 60,
    weight_max: 72,
    price: 2800,
    branch_id: "b1",
    images: ["/images/branches/1.webp", "/images/1.webp", "/images/branches/1.webp"],
    is_active: true,
    created_at: "2026-01-02T00:00:00Z",
    branch: branchBySlug.get("portsaid-soiree")!,
  },
  {
    id: "wd-1044",
    code: "WD-1044",
    name: "أسود مطرّز",
    category: "soiree",
    description:
      "فستان سهرة أسود فاخر بتطريز يدوي لامع يبرز جمال القوام لإطلالة مسائية ساحرة.",
    weight_min: 50,
    weight_max: 60,
    price: 3500,
    branch_id: "b2",
    images: ["/images/1.webp", "/images/branches/1.webp", "/images/1.webp"],
    is_active: true,
    created_at: "2026-01-03T00:00:00Z",
    branch: branchBySlug.get("secondlook-soiree")!,
  },
  {
    id: "wd-1045",
    code: "WD-1045",
    name: "تفتا نبيتي",
    category: "soiree",
    description:
      "فستان نبيتي بكتف واحد وتفصيلة وردة بارزة، مع تنورة واسعة من التفتا.",
    weight_min: 65,
    weight_max: 78,
    price: 3400,
    branch_id: "b3",
    images: ["/images/branches/1.webp", "/images/1.webp", "/images/branches/1.webp"],
    is_active: true,
    created_at: "2026-01-04T00:00:00Z",
    branch: branchBySlug.get("cairo-soiree")!,
  },
  {
    id: "wd-2001",
    code: "WD-2001",
    name: "زفاف ساتان",
    category: "wedding",
    description:
      "فستان زفاف ساتان ملكي بتصميم كلاسيكي أنيق وذيل طويل فاخر يليق بيومكِ الأجمل.",
    weight_min: 54,
    weight_max: 66,
    price: 8500,
    branch_id: "b4",
    images: ["/images/2.webp", "/images/branches/2.webp", "/images/2.webp"],
    is_active: true,
    created_at: "2026-01-05T00:00:00Z",
    branch: branchBySlug.get("almshaya-vip-wedding")!,
  },
  {
    id: "wd-2002",
    code: "WD-2002",
    name: "دانتيل بالطرحة",
    category: "wedding",
    description:
      "فستان زفاف من الدانتيل الفرنسي الفاخر مع طرحة مطرزة متناسقة وتفاصيل ناعمة.",
    weight_min: 58,
    weight_max: 70,
    price: 9200,
    branch_id: "b5",
    images: ["/images/branches/2.webp", "/images/2.webp", "/images/branches/2.webp"],
    is_active: true,
    created_at: "2026-01-06T00:00:00Z",
    branch: branchBySlug.get("almshaya-2-wedding")!,
  },
  {
    id: "wd-2003",
    code: "WD-2003",
    name: "كريب عاجي",
    category: "wedding",
    description:
      "فستان زفاف من الكريب العاجي بقصة انسيابية راقية وتفاصيل عصرية هادئة.",
    weight_min: 52,
    weight_max: 64,
    price: 7800,
    branch_id: "b6",
    images: ["/images/2.webp", "/images/branches/2.webp", "/images/2.webp"],
    is_active: true,
    created_at: "2026-01-07T00:00:00Z",
    branch: branchBySlug.get("cairo-wedding")!,
  },
  {
    id: "wd-2004",
    code: "WD-2004",
    name: "تول باللؤلؤ",
    category: "wedding",
    description:
      "فستان زفاف من التول الفاخر المرصع بحبات اللؤلؤ اليدوية وتنورة منفوشة حالمة.",
    weight_min: 62,
    weight_max: 76,
    price: 9800,
    branch_id: "b7",
    images: ["/images/branches/2.webp", "/images/2.webp", "/images/branches/2.webp"],
    is_active: true,
    created_at: "2026-01-08T00:00:00Z",
    branch: branchBySlug.get("zagazig-wedding")!,
  },
  {
    id: "wd-1046",
    code: "WD-1046",
    name: "ساتان سماوي",
    category: "soiree",
    description:
      "فستان ساتان سماوي بياقة درابيه ناعمة وتنورة واسعة مريحة تناسب جميع السهرات.",
    weight_min: 60,
    weight_max: 70,
    price: 2600,
    branch_id: "b0",
    images: ["/images/1.webp", "/images/branches/1.webp", "/images/1.webp"],
    is_active: true,
    created_at: "2026-01-09T00:00:00Z",
    branch: branchBySlug.get("almshaya-soiree")!,
  },
  {
    id: "wd-1047",
    code: "WD-1047",
    name: "شامبين مطرّز",
    category: "soiree",
    description:
      "فستان سهرة بلون الشامبين مطرز بالكامل بأكمام قصيرة وتصميم راقٍ يناسب المناسبات الكبرى.",
    weight_min: 64,
    weight_max: 75,
    price: 3900,
    branch_id: "b0",
    images: ["/images/branches/1.webp", "/images/1.webp", "/images/branches/1.webp"],
    is_active: true,
    created_at: "2026-01-10T00:00:00Z",
    branch: branchBySlug.get("almshaya-soiree")!,
  },
  {
    id: "wd-1048",
    code: "WD-1048",
    name: "تول ليلكي",
    category: "soiree",
    description:
      "فستان تول ليلكي بتطريزات زهور رقيقة وتنورة واسعة خفيفة لإطلالة حالمة.",
    weight_min: 48,
    weight_max: 58,
    price: 3100,
    branch_id: "b0",
    images: ["/images/1.webp", "/images/branches/1.webp", "/images/1.webp"],
    is_active: true,
    created_at: "2026-01-11T00:00:00Z",
    branch: branchBySlug.get("almshaya-soiree")!,
  },
  {
    id: "wd-1049",
    code: "WD-1049",
    name: "قطيفة كحلي",
    category: "soiree",
    description:
      "فستان قطيفة كحلي فاخر بقصة كلاسيكية مميزة وتفاصيل أنيقة للمناسبات المسائية.",
    weight_min: 72,
    weight_max: 84,
    price: 3300,
    branch_id: "b2",
    images: ["/images/branches/1.webp", "/images/1.webp", "/images/branches/1.webp"],
    is_active: true,
    created_at: "2026-01-12T00:00:00Z",
    branch: branchBySlug.get("secondlook-soiree")!,
  },
];

export async function getAllBranches(): Promise<CatalogBranch[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return FALLBACK_BRANCHES;

  const { data, error } = await supabase
    .from("branches")
    .select("*")
    .eq("is_active", true)
    .order("created_at", { ascending: true });

  if (error || !data) return FALLBACK_BRANCHES;
  return data as CatalogBranch[];
}

export async function getBranchesByCategory(
  category: "soiree" | "wedding" | "tailoring",
): Promise<CatalogBranch[]> {
  const all = await getAllBranches();
  return all.filter((b) => b.category === category);
}

export function catalogBranchToBranchData(branch: CatalogBranch) {
  const cleanPhone = branch.whatsapp.replace(/[^\d]/g, "");
  const typeLabel =
    branch.category === "wedding"
      ? "زفاف"
      : branch.category === "tailoring"
        ? "تفصيل"
        : "سواريه";

  return {
    id: branch.id,
    type: typeLabel,
    name: branch.name,
    city: branch.city,
    address: branch.address,
    phone: branch.phone,
    hours: branch.hours,
    whatsappLink: `https://wa.me/${cleanPhone}`,
    googleMapsLink: branch.google_maps_url,
    phoneLink: `tel:+${cleanPhone}`,
    catalogSlug: branch.category !== "tailoring" ? branch.slug : undefined,
    lat: branch.lat ?? undefined,
    lng: branch.lng ?? undefined,
  };
}

export async function getBranchBySlug(
  slug: string,
): Promise<CatalogBranch | null> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return FALLBACK_BRANCHES.find((b) => b.slug === slug) ?? null;
  }

  const { data, error } = await supabase
    .from("branches")
    .select("*")
    .eq("slug", slug)
    .eq("is_active", true)
    .maybeSingle();

  if (error || !data) return null;
  return data as CatalogBranch;
}

export async function getAllDresses(): Promise<Dress[]> {
  const supabase = getSupabaseClient();
  if (!supabase) return FALLBACK_DRESSES;

  const { data, error } = await supabase
    .from("dresses")
    .select("*, branch:branches(*)")
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error || !data) return FALLBACK_DRESSES;
  return (data as unknown as Dress[]).filter((d) => Boolean(d.branch));
}

export async function getDressesByBranchSlug(slug: string): Promise<Dress[]> {
  const branch = await getBranchBySlug(slug);
  if (!branch) return [];

  const supabase = getSupabaseClient();
  if (!supabase) {
    return FALLBACK_DRESSES.filter((d) => d.branch.slug === slug);
  }

  const { data, error } = await supabase
    .from("dresses")
    .select("*, branch:branches(*)")
    .eq("branch_id", branch.id)
    .eq("is_active", true)
    .order("created_at", { ascending: false });

  if (error || !data) return [];
  return (data as unknown as Dress[]).filter((d) => Boolean(d.branch));
}

export async function getDressById(id: string): Promise<Dress | null> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return (
      FALLBACK_DRESSES.find(
        (d) => d.id === id || d.code.toLowerCase() === id.toLowerCase(),
      ) ?? null
    );
  }

  const { data, error } = await supabase
    .from("dresses")
    .select("*, branch:branches(*)")
    .eq("id", id)
    .eq("is_active", true)
    .maybeSingle();

  if (error || !data) return null;
  return data as unknown as Dress;
}

export async function getRelatedDresses(dress: Dress): Promise<Dress[]> {
  const all = await getAllDresses();
  const sameCategory = all.filter(
    (d) => d.id !== dress.id && d.category === dress.category,
  );
  const sameBranchFirst = [
    ...sameCategory.filter((d) => d.branch_id === dress.branch_id),
    ...sameCategory.filter((d) => d.branch_id !== dress.branch_id),
  ];
  return sameBranchFirst.slice(0, 4);
}

export function buildDressWhatsAppUrl(dress: Dress): string {
  const message = `السلام عليكم، هل فستان ${dress.name} ( ${dress.code} ) متاح للإيجار حاليًا في ${dress.branch.name}؟`;
  const phone = dress.branch.whatsapp.replace(/[^\d]/g, "");
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

export function dressMatchesWeightRange(
  dress: Pick<Dress, "weight_min" | "weight_max">,
  min: number,
  max: number,
): boolean {
  return dress.weight_min <= max && dress.weight_max >= min;
}
