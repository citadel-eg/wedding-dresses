import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "فروعنا | اختاري نوع الفرع",
  description:
    "اختاري القسم لعرض عناوين فروع Wedding Dresses وطرق التواصل في القاهرة والمنصورة والزقازيق — سواريه، زفاف، وتفصيل.",
  alternates: {
    canonical: `${SITE_URL}/branches`,
  },
  openGraph: {
    title: "فروعنا | اختاري نوع الفرع | Wedding Dresses",
    description:
      "اختاري القسم لعرض عناوين فروعه وطرق التواصل — سواريه، زفاف، وتفصيل.",
    url: `${SITE_URL}/branches`,
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "فروع Wedding Dresses",
      },
    ],
  },
};

const BRANCH_TYPES = [
  {
    id: "soiree",
    title: "سواريه",
    description: "فساتين سهرة راقية تناسب أرقى المناسبات بلمسة عصرية.",
    cta: "عرض جميع الفروع",
    image: "/images/1.webp",
    href: "/branches/soiree",
  },
  {
    id: "wedding",
    title: "زفاف",
    description: "فساتين زفاف فاخرة بتصاميم خالدة تليق بيومكِ الأجمل.",
    cta: "عرض جميع الفروع",
    image: "/images/2.webp",
    href: "/branches/wedding",
  },
  {
    id: "tailoring",
    title: "تفصيل",
    description: "خدمة تفصيل خاصة على مقاسكِ بأدق التفاصيل وأجود الخامات.",
    cta: "تفاصيل الفرع",
    image: "/images/3.webp",
    href: "/branches/tailoring",
  },
];

export default function BranchesHubPage() {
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
        name: "فروعنا",
        item: `${SITE_URL}/branches`,
      },
    ],
  };

  return (
    <div className="bg-white min-h-[75vh] w-full" dir="rtl">
      <JsonLd data={breadcrumbSchema} />

      <section className="py-16 md:py-24">
        <div className="container 2xl:max-w-360 mx-auto px-6 lg:px-12 flex flex-col gap-10 md:gap-14">
          {/* Heading */}
          <div className="flex flex-col items-center gap-2 text-center">
            <div className="flex items-center gap-3.5">
              <span className="w-8 h-px bg-(--color-primary)" />
              <span className="font-serif font-medium text-[18px] text-(--color-primary-active)">
                فروعنا
              </span>
              <span className="w-8 h-px bg-(--color-primary)" />
            </div>
            <h1 className="font-sans font-bold text-3xl sm:text-4xl md:text-[46px] text-(--color-foreground)">
              اختاري نوع الفرع
            </h1>
            <p className="font-sans text-[15px] md:text-[17px] text-(--color-foreground-muted) mt-1">
              اختاري القسم لعرض عناوين فروعه وطرق التواصل.
            </p>
          </div>

          {/* 3 Branch Category Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {BRANCH_TYPES.map((item) => (
              <Link
                key={item.id}
                href={item.href}
                className="bg-white border border-(--color-border) rounded-[24px] overflow-hidden p-px shadow-[0px_24px_60px_-38px_rgba(120,90,30,0.2)] flex flex-col group transition-all hover:border-(--color-primary)/60"
              >
                <div className="h-64 md:h-80 relative w-full overflow-hidden rounded-t-[23px]">
                  <Image
                    src={item.image}
                    alt={`فروع ${item.title} - Wedding Dresses`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                <div className="bg-white border-t border-(--color-primary) flex flex-col gap-4 px-6 py-6 rounded-b-[23px] flex-1 justify-between text-right">
                  <div className="flex flex-col gap-2">
                    <h2 className="font-serif font-semibold text-xl md:text-2xl text-(--color-foreground)">
                      {item.title}
                    </h2>
                    <p className="font-sans font-medium text-sm md:text-base text-(--color-foreground-muted)">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 mt-2">
                    <span className="font-sans font-bold text-sm md:text-base text-(--color-primary-active)">
                      {item.cta}
                    </span>
                    <ArrowLeft className="w-4 h-4 text-(--color-primary-active) transition-transform group-hover:-translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
