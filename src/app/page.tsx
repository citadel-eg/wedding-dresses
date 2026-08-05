import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { Categories } from "@/components/home/Categories";
import { Features } from "@/components/home/Features";
import { Contact } from "@/components/home/Contact";
import { JsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "الصفحة الرئيسية | فساتين الزفاف والسواريه",
  description:
    "اكتشفي فستان أحلامكِ معنا. نقدم مجموعة راقية من فساتين السواريه والزفاف والتفصيل بأدق التفاصيل وأجود الخامات.",
  alternates: {
    canonical: "https://wedding-dresses.vercel.app",
  },
  openGraph: {
    title: "Wedding Dresses | الصفحة الرئيسية",
    description:
      "اكتشفي فستان أحلامكِ معنا. نقدم مجموعة راقية من فساتين السواريه والزفاف والتفصيل.",
    url: "https://wedding-dresses.vercel.app",
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Wedding Dresses Hero Image",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Wedding Dresses | الصفحة الرئيسية",
    description:
      "اكتشفي فستان أحلامكِ معنا. نقدم مجموعة راقية من فساتين السواريه والزفاف والتفصيل.",
    images: ["/images/hero.jpg"],
  },
};

export default function Home() {
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "الرئيسية",
        item: "https://wedding-dresses.vercel.app",
      },
    ],
  };

  return (
    <div className="flex-1 flex flex-col items-center">
      <JsonLd data={breadcrumbSchema} />
      <Hero />
      <Categories />
      <Features />
      <Contact />
    </div>
  );
}
