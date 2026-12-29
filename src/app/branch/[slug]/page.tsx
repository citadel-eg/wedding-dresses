import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BranchCatalogClient } from "@/components/catalog/BranchCatalogClient";
import { getBranchBySlug, getDressesByBranchSlug } from "@/lib/catalog";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const branch = await getBranchBySlug(slug);

  if (!branch) {
    return {
      title: "الفرع غير موجود",
    };
  }

  return {
    title: `${branch.name} | كتالوج الفرع`,
    description: `تصفحي كتالوج فساتين ${branch.name} (${branch.address}). تواصلي معنا عبر واتساب أو الهاتف أو خرائط Google.`,
    alternates: {
      canonical: `${SITE_URL}/branch/${branch.slug}`,
    },
    openGraph: {
      title: `${branch.name} | Wedding Dresses`,
      description: `تصفحي كتالوج فساتين ${branch.name} في ${branch.city}.`,
      url: `${SITE_URL}/branch/${branch.slug}`,
      locale: "ar_EG",
      type: "website",
      images: [
        {
          url: "/images/hero.jpg",
          width: 1200,
          height: 630,
          alt: branch.name,
        },
      ],
    },
  };
}

export default async function SingleBranchCatalogPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const [branch, dresses] = await Promise.all([
    getBranchBySlug(slug),
    getDressesByBranchSlug(slug),
  ]);

  if (!branch) {
    notFound();
  }

  return <BranchCatalogClient branch={branch} dresses={dresses} />;
}
