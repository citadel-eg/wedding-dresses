import type { Metadata } from "next";
import { DressCatalogClient } from "@/components/catalog/DressCatalogClient";
import { getAllBranches, getAllDresses } from "@/lib/catalog";
import { SITE_URL } from "@/lib/seo";
import type { DressCategory } from "@/types/catalog";

export const metadata: Metadata = {
  title: "كل الفساتين | كتالوج الإيجار",
  description:
    "تصفحي كتالوج فساتين الزفاف والسواريه للإيجار حسب الفرع ونطاق الوزن في القاهرة والمنصورة والزقازيق.",
  alternates: {
    canonical: `${SITE_URL}/dresses`,
  },
  openGraph: {
    title: "كل الفساتين | Wedding Dresses",
    description:
      "تصفحي كتالوج فساتين الزفاف والسواريه للإيجار حسب الفرع ونطاق الوزن.",
    url: `${SITE_URL}/dresses`,
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "كتالوج فساتين Wedding Dresses",
      },
    ],
  },
};

export const dynamic = "force-dynamic";

export default async function DressesPage(props: {
  searchParams?: Promise<{
    category?: string;
    branch?: string;
    weight?: string;
  }>;
}) {
  const searchParams = await props.searchParams;
  const [dresses, branches] = await Promise.all([
    getAllDresses(),
    getAllBranches(),
  ]);

  const initialCategory: "all" | DressCategory =
    searchParams?.category === "soiree" || searchParams?.category === "wedding"
      ? searchParams.category
      : "all";

  return (
    <DressCatalogClient
      dresses={dresses}
      branches={branches}
      initialCategory={initialCategory}
      initialBranchSlug={searchParams?.branch ?? ""}
      initialWeightId={searchParams?.weight ?? ""}
    />
  );
}
