import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/seo";

export const metadata: Metadata = {
  title: "فروعنا وبوتيكاتنا | عناوين ومواقع الفروع",
  description:
    "تعرفي على كافة فروع وبوتيكات Wedding Dresses في القاهرة والمنصورة والزقازيق. زورينا لتجربة أجمل تشكيلات فساتين الزفاف والسواريه.",
  alternates: {
    canonical: `${SITE_URL}/store-placement`,
  },
  openGraph: {
    title: "فروعنا وبوتيكاتنا | Wedding Dresses",
    description: "تعرفي على كافة فروع وبوتيكات Wedding Dresses وساعات العمل والعناوين.",
    url: `${SITE_URL}/store-placement`,
    locale: "ar_EG",
    type: "website",
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "فروع وبوتيكات Wedding Dresses",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "فروعنا وبوتيكاتنا | Wedding Dresses",
    description: "تعرفي على كافة فروع وبوتيكات Wedding Dresses وساعات العمل والعناوين.",
    images: ["/images/hero.jpg"],
  },
};

export default function StorePlacement() {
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
        item: `${SITE_URL}/store-placement`,
      },
    ],
  };

  return (
    <div className="flex flex-col w-full bg-white">
      <JsonLd data={breadcrumbSchema} />

      {/* Header */}
      <section className="py-24 bg-neutral-50 text-center px-4">
        <h1 className="font-serif text-4xl md:text-5xl text-neutral-900 mb-4">فروعنا وبوتيكاتنا</h1>
        <div className="w-16 h-px bg-neutral-300 mx-auto mb-6"></div>
        <p className="text-neutral-500 max-w-lg mx-auto text-sm md:text-base leading-relaxed">
          عيشي تجربة Wedding Dresses الفريدة بنفسكِ. تفضلي بزيارة أقرب بوتيك لتجربة أحدث تشكيلاتنا الراقية.
        </p>
      </section>

      {/* Stores Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            
            {/* Store 1 */}
            <div className="flex flex-col group">
              <div className="relative w-full aspect-video mb-8 overflow-hidden">
                <Image 
                  src="https://images.unsplash.com/photo-1565225134768-45e0544f8fbe?q=80&w=1000&auto=format&fit=crop" 
                  alt="فرع القاهرة التجمع الخامس"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="font-serif text-2xl text-neutral-900 mb-2">فرع القاهرة (التجمع الخامس)</h2>
                  <p className="text-sm text-neutral-500 leading-relaxed mb-4">
                    النرجس 6، شارع كعب بن مالك، فيلا 6<br />
                    القاهرة، مصر
                  </p>
                  <p className="text-sm text-neutral-500 mb-1">يومياً: 1:00 ظهراً - 10:00 مساءً</p>
                  <p className="text-sm text-neutral-500 mb-6">هاتف: 01070002203</p>
                </div>
                <Link href="/contact" className="text-xs tracking-widest uppercase border-b border-neutral-900 pb-1 text-neutral-900 hover:text-neutral-500 hover:border-neutral-500 transition-colors">
                  احجزي موعدكِ
                </Link>
              </div>
            </div>

            {/* Store 2 */}
            <div className="flex flex-col group">
              <div className="relative w-full aspect-video mb-8 overflow-hidden">
                <Image 
                  src="https://images.unsplash.com/photo-1512413914878-154a4f89d389?q=80&w=1000&auto=format&fit=crop" 
                  alt="فرع المنصورة المشاية"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="font-serif text-2xl text-neutral-900 mb-2">فرع المنصورة VIP (المشاية)</h2>
                  <p className="text-sm text-neutral-500 leading-relaxed mb-4">
                    المشاية السفلية، أمام مسجد الصديق<br />
                    المنصورة، مصر
                  </p>
                  <p className="text-sm text-neutral-500 mb-1">يومياً: 1:00 ظهراً - 10:00 مساءً</p>
                  <p className="text-sm text-neutral-500 mb-6">هاتف: 01030107299</p>
                </div>
                <Link href="/contact" className="text-xs tracking-widest uppercase border-b border-neutral-900 pb-1 text-neutral-900 hover:text-neutral-500 hover:border-neutral-500 transition-colors">
                  احجزي موعدكِ
                </Link>
              </div>
            </div>

            {/* Store 3 */}
            <div className="flex flex-col group">
              <div className="relative w-full aspect-video mb-8 overflow-hidden">
                <Image 
                  src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1000&auto=format&fit=crop" 
                  alt="فرع الزقازيق"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 50vw"
                />
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="font-serif text-2xl text-neutral-900 mb-2">فرع الزقازيق</h2>
                  <p className="text-sm text-neutral-500 leading-relaxed mb-4">
                    آخر شارع طلبة عويضة، بعد قباني فوق صيدلية عامر<br />
                    الزقازيق، مصر
                  </p>
                  <p className="text-sm text-neutral-500 mb-1">يومياً: 1:00 ظهراً - 10:00 مساءً</p>
                  <p className="text-sm text-neutral-500 mb-6">هاتف: 01014227646</p>
                </div>
                <Link href="/contact" className="text-xs tracking-widest uppercase border-b border-neutral-900 pb-1 text-neutral-900 hover:text-neutral-500 hover:border-neutral-500 transition-colors">
                  احجزي موعدكِ
                </Link>
              </div>
            </div>
            
            {/* Map Information */}
            <div className="flex flex-col h-full">
              <div className="w-full h-full min-h-75 bg-neutral-100 flex items-center justify-center p-8 border border-neutral-200">
                <div className="text-center">
                  <svg className="w-12 h-12 text-neutral-400 mx-auto mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.243-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <h3 className="font-serif text-xl text-neutral-800 mb-2">خريطة الفروع</h3>
                  <p className="text-sm text-neutral-500">زورينا في أقرب فرع إليكِ للحصول على أرقى خدمة وتصميم.</p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}
