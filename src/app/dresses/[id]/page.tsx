import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DressDetailsClient } from "@/components/catalog/DressDetailsClient";
import { getDressById, getRelatedDresses } from "@/lib/catalog";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata(props: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await props.params;
  const dress = await getDressById(id);

  if (!dress) {
    return {
      title: "الفستان غير موجود",
    };
  }

  const categoryLabel = dress.category === "wedding" ? "زفاف" : "سواريه";

  return {
    title: `${dress.name} | فساتين ${categoryLabel} للإيجار`,
    description:
      dress.description ||
      `فستان ${dress.name} متاح للإيجار في ${dress.branch.name} (${dress.branch.city}). الوزن التقريبي من ${dress.weight_min} إلى ${dress.weight_max} كجم.`,
    alternates: {
      canonical: `${SITE_URL}/dresses/${dress.id}`,
    },
    openGraph: {
      title: `${dress.name} | Wedding Dresses`,
      description: dress.description,
      url: `${SITE_URL}/dresses/${dress.id}`,
      locale: "ar_EG",
      type: "website",
      images: [
        {
          url: dress.images[0] || "/images/hero.jpg",
          width: 800,
          height: 1067,
          alt: dress.name,
        },
      ],
    },
  };
}

export default async function DressDetailsPage(props: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await props.params;
  const dress = await getDressById(id);

  if (!dress) {
    notFound();
  }

  const relatedDresses = await getRelatedDresses(dress);

  return <DressDetailsClient dress={dress} relatedDresses={relatedDresses} />;
}
