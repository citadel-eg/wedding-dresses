import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Categories } from "@/components/home/Categories";
import { FeaturedDresses } from "@/components/home/FeaturedDresses";
import { Features } from "@/components/home/Features";
import { Contact } from "@/components/home/Contact";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAllDresses } from "@/lib/catalog";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: {
    absolute: "Wedding Dresses | فساتين زفاف وسواريه وتفصيل في مصر",
  },
  description:
    "اكتشفي فستان أحلامكِ معنا. نقدم مجموعة راقية من فساتين السواريه والزفاف والتفصيل بأدق التفاصيل وأجود الخامات في القاهرة والمنصورة والزقازيق.",
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    title: "Wedding Dresses | فساتين زفاف وسواريه وتفصيل في مصر",
    description:
      "اكتشفي فستان أحلامكِ معنا. نقدم مجموعة راقية من فساتين السواريه والزفاف والتفصيل في القاهرة والمنصورة والزقازيق.",
    url: SITE_URL,
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Wedding Dresses - فساتين زفاف وسواريه وتفصيل",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wedding Dresses | فساتين زفاف وسواريه وتفصيل في مصر",
    description:
      "اكتشفي فستان أحلامكِ معنا. نقدم مجموعة راقية من فساتين السواريه والزفاف والتفصيل.",
    images: ["/images/hero.jpg"],
  },
};

export const dynamic = "force-dynamic";

export default async function Home() {
  const dresses = await getAllDresses();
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
    ],
  };

  return (
    <div className="flex-1 flex flex-col items-center">
      <JsonLd data={breadcrumbSchema} />
      <Hero />
      <Categories />
      <FeaturedDresses dresses={dresses} />
      <Features />
      <Contact />
    </div>
  );
}
