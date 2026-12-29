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
  title: "تفصيل فساتين خاصة | خياطة وتفصيل راقي على مقاسكِ",
  description:
    "خدمة تفصيل فساتين خاصة ومخصصة بأدق التفاصيل وأجود الخامات العالمية. صممي فستان أحلامكِ مع خبيرات التصميم والتفصيل.",
  alternates: {
    canonical: `${SITE_URL}/branches/tailoring`,
  },
  keywords: [
    "تفصيل فساتين",
    "تفصيل فساتين زفاف",
    "تفصيل فساتين سواريه",
    "خياطة فساتين",
    "أتيليه تفصيل",
    "تفصيل المنصورة",
    "Nada Salah Couture",
    "Custom Dress Tailoring",
  ],
  openGraph: {
    title: "خدمة التفصيل | Wedding Dresses",
    description:
      "خدمة تفصيل خاصة على مقاسكِ بأدق التفاصيل وأجود الخامات. اعثري على أقرب فرع تفصيل إليكِ.",
    url: `${SITE_URL}/branches/tailoring`,
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/images/branches/3.webp",
        width: 1200,
        height: 630,
        alt: "تفصيل فساتين خاصة",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "خدمة التفصيل | Wedding Dresses",
    description:
      "خدمة تفصيل خاصة على مقاسكِ بأدق التفاصيل وأجود الخامات.",
    images: ["/images/branches/3.webp"],
  },
};

export default async function TailoringBranchesPage(props: {
  searchParams?: Promise<{ location?: string }>;
}) {
  const searchParams = await props.searchParams;
  const location = searchParams?.location;

  const dbBranches = await getBranchesByCategory("tailoring");
  const tailoringBranches = dbBranches.map(catalogBranchToBranchData);
  const branches = [...tailoringBranches];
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
        name: "تفصيل فساتين",
        item: `${SITE_URL}/branches/tailoring`,
      },
    ],
  };

  const localBusinessSchemas = {
    "@context": "https://schema.org",
    "@graph": tailoringBranches.map((branch) => ({
      "@type": "ClothingStore",
      "@id": `${SITE_URL}/branches/tailoring#${branch.id}`,
      name: `Wedding Dresses Couture & Tailoring - ${branch.name}`,
      image: `${SITE_URL}/images/branches/3.webp`,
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
      url: `${SITE_URL}/branches/tailoring`,
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={localBusinessSchemas} />
      <BranchPage
        heroTag="Wedding Dresses"
        heroTitle="تفصيل"
        heroDescription="خدمة تفصيل خاصة على مقاسكِ بأدق التفاصيل وأجود الخامات."
        heroImage="/images/branches/3.webp"
        socialLinks={{
          instagram:
            "https://www.instagram.com/nada_salah_couture?igsh=MXFrbDhuYWw5OXh3YQ==",
          facebook:
            "https://www.facebook.com/share/1K4JqgApgt/?mibextid=wwXIfr",
          tiktok:
            "https://www.tiktok.com/@nada_salah_eissa?_r=1&_t=ZS-983dliTC4qz",
          whatsapp: "http://wa.me/201005152373",
        }}
        sectionTag="الفروع المتاحة"
        sectionTitle="التفصيل"
        sectionDescription="اعثري على أقرب فرع تفصيل إليكِ وتواصلي معه مباشرةً."
        branches={branches}
        searchLocation={location}
      />
    </>
  );
}
