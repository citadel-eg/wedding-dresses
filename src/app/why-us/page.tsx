import type { Metadata } from "next";
import { Features } from "@/components/home/Features";
import { Contact } from "@/components/home/Contact";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "لماذا نحن | تجربة استثنائية تستحقينها",
  description:
    "اكتشفي لماذا تختارنا أكثر من 50,000 عروس — خامات فاخرة، أحدث التصاميم، خدمة تفصيل خاصة، وتجربة قياس مريحة في فروعنا بالقاهرة والمنصورة والزقازيق.",
  alternates: {
    canonical: `${SITE_URL}/why-us`,
  },
  openGraph: {
    title: "لماذا نحن | Wedding Dresses",
    description:
      "تجربة استثنائية تستحقينها — خامات فاخرة، أحدث التصاميم، وفريق متخصص لخدمتك.",
    url: `${SITE_URL}/why-us`,
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "لماذا نحن - Wedding Dresses",
      },
    ],
  },
};

export default function WhyUsPage() {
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
        name: "لماذا نحن",
        item: `${SITE_URL}/why-us`,
      },
    ],
  };

  return (
    <div className="flex-1 flex flex-col items-center bg-(--color-background-alt)">
      <JsonLd data={breadcrumbSchema} />
      <Features />
      <Contact />
    </div>
  );
}
