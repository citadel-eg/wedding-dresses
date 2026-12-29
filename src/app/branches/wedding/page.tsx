import type { Metadata } from "next";
import { BranchPage } from "@/components/branches/BranchPage";
import {
  catalogBranchToBranchData,
  getBranchesByCategory,
} from "@/lib/catalog";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "فساتين زفاف | تشكيلة راقية وفروع متعددة",
  description:
    "استكشفي أحدث صيحات فساتين الزفاف بلمسات فاخرة وخامات عالية الجودة. فروعنا متاحة في القاهرة، المنصورة، والزقازيق.",
  alternates: {
    canonical: `${SITE_URL}/branches/wedding`,
  },
  keywords: [
    "فساتين زفاف",
    "فساتين عرايس",
    "ثوب زفاف",
    "فساتين زفاف المنصورة",
    "فساتين زفاف القاهرة",
    "فساتين زفاف الزقازيق",
    "Wedding Dresses Bridal",
  ],
  openGraph: {
    title: "فساتين زفاف | Wedding Dresses",
    description:
      "أحدث صيحات فساتين الزفاف بأفضل الخامات. اعثري على أقرب فرع إليكِ وتواصلي معنا.",
    url: `${SITE_URL}/branches/wedding`,
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/images/branches/2.webp",
        width: 1200,
        height: 630,
        alt: "فساتين زفاف",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "فساتين زفاف | Wedding Dresses",
    description: "أحدث صيحات فساتين الزفاف بأفضل الخامات.",
    images: ["/images/branches/2.webp"],
  },
};

export default async function WeddingBranchesPage(props: {
  searchParams?: Promise<{ location?: string }>;
}) {
  const searchParams = await props.searchParams;
  const location = searchParams?.location;

  const dbBranches = await getBranchesByCategory("wedding");
  const weddingBranches = dbBranches.map(catalogBranchToBranchData);
  const branches = [...weddingBranches];
  if (location) {
    branches.sort((a, b) => {
      if (a.city === location && b.city !== location) return -1;
      if (a.city !== location && b.city === location) return 1;
      return 0;
    });
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "الرئيسية",
        item: SITE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "فساتين زفاف",
        item: `${SITE_URL}/branches/wedding`,
      },
    ],
  };

  const localBusinessSchemas = {
    "@context": "https://schema.org",
    "@graph": weddingBranches.map((branch) => ({
      "@type": "ClothingStore",
      "@id": `${SITE_URL}/branches/wedding#${branch.id}`,
      name: `Wedding Dresses - ${branch.name}`,
      image: `${SITE_URL}/images/branches/2.webp`,
      address: {
        "@type": "PostalAddress",
        streetAddress: branch.address,
        addressLocality: branch.city,
        addressRegion: branch.city,
        addressCountry: "EG",
      },
      telephone: branch.phone,
      priceRange: "$$$",
      hasMap: branch.googleMapsLink,
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "13:00",
          closes: "22:00",
        },
      ],
      geo: {
        "@type": "GeoCoordinates",
        latitude: branch.lat,
        longitude: branch.lng,
      },
      url: `${SITE_URL}/branches/wedding`,
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={localBusinessSchemas} />
      <BranchPage
        heroTag="Wedding Dresses"
        heroTitle="فروع الزفاف"
        heroDescription="أحدث صيحات فساتين الزفاف بأفضل الخامات."
        heroImage="/images/branches/2.webp"
        socialLinks={{
          instagram:
            "https://www.instagram.com/mohamed_emara.official?igsh=MWRyZ3BmbWhvN3d2MQ==",
          facebook:
            "https://www.facebook.com/share/19ew9j8G9Z/?mibextid=wwXIfr",
          tiktok:
            "https://www.tiktok.com/@wedding_dresses_bridal?_r=1&_t=ZS-983daF6jU4C",
        }}
        sectionTag="الفروع المتاحة"
        sectionTitle="فساتين زفاف"
        sectionDescription="اعثري على أقرب فرع فساتين زفاف إليكِ وتواصلي معه مباشرةً."
        branches={branches}
        searchLocation={location}
      />
    </>
  );
}
