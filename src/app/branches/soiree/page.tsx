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
  title: "فساتين سواريه وسكند لوك | تشكيلة راقية لكل المناسبات",
  description:
    "اكتشفي أجمل فساتين السواريه والسكند لوك بتصاميم عصرية وأنيقة. تصفحي فروعنا المتاحة في المنصورة والقاهرة وكوني متألقة في كل مناسبة.",
  alternates: {
    canonical: `${SITE_URL}/branches/soiree`,
  },
  keywords: [
    "فساتين سواريه",
    "فساتين خطوبة",
    "سكند لوك",
    "فساتين سهرة",
    "فساتين سواريه المنصورة",
    "فساتين سواريه القاهرة",
    "Soirée Dresses",
    "Second Look Dresses",
  ],
  openGraph: {
    title: "سواريه والسكندلوك | Wedding Dresses",
    description:
      "فساتين سواريه مميزة تناسب جميع مناسباتك. اعثري على أقرب فرع إليكِ وتواصلي معه مباشرةً.",
    url: `${SITE_URL}/branches/soiree`,
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/images/branches/1.webp",
        width: 1200,
        height: 630,
        alt: "فساتين سواريه",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "سواريه والسكندلوك | Wedding Dresses",
    description: "فساتين سواريه مميزة تناسب جميع مناسباتك.",
    images: ["/images/branches/1.webp"],
  },
};

export default async function SoireeBranchesPage(props: {
  searchParams?: Promise<{ location?: string }>;
}) {
  const searchParams = await props.searchParams;
  const location = searchParams?.location;

  const dbBranches = await getBranchesByCategory("soiree");
  const soireeBranches = dbBranches.map(catalogBranchToBranchData);
  const branches = [...soireeBranches];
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
        name: "سواريه والسكندلوك",
        item: `${SITE_URL}/branches/soiree`,
      },
    ],
  };

  const localBusinessSchemas = {
    "@context": "https://schema.org",
    "@graph": soireeBranches.map((branch) => ({
      "@type": "ClothingStore",
      "@id": `${SITE_URL}/branches/soiree#${branch.id}`,
      name: `Wedding Dresses Soirée - ${branch.name}`,
      image: `${SITE_URL}/images/branches/1.webp`,
      address: {
        "@type": "PostalAddress",
        streetAddress: branch.address,
        addressLocality: branch.city,
        addressRegion: branch.city,
        addressCountry: "EG",
      },
      telephone: branch.phone,
      priceRange: "$$",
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
      url: `${SITE_URL}/branches/soiree`,
    })),
  };

  return (
    <>
      <JsonLd data={breadcrumbSchema} />
      <JsonLd data={localBusinessSchemas} />
      <BranchPage
        heroTag="Soirée & Second Look"
        heroTitle="سواريه والسكندلوك"
        heroDescription="فساتين سواريه مميزة تناسب جميع مناسباتك."
        heroImage="/images/branches/1.webp"
        socialLinks={{
          instagram:
            "https://www.instagram.com/wedding_dresses_soiree?igsh=MW1tN2dmeTFqdmg5Zg%3D%3D&utm_source=qr",
          facebook:
            "https://www.facebook.com/share/195wREEs3Q/?mibextid=wwXIfr",
          tiktok:
            "https://www.tiktok.com/@wedding_dresses_soire?_r=1&_t=ZS-983dN3A99a0",
          whatsapp: "http://wa.me/201039304444",
        }}
        sectionTag="الفروع المتاحة"
        sectionTitle="سواريه والسكندلوك"
        sectionDescription="اعثري على أقرب فرع إليكِ وتواصلي معه مباشرةً."
        branches={branches}
        searchLocation={location}
      />
    </>
  );
}
