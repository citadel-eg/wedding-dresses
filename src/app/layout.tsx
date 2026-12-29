import type { Metadata, Viewport } from "next";
import { El_Messiri, Tajawal, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LenisProvider } from "@/components/providers/LenisProvider";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL, SITE_NAME, GOOGLE_SITE_VERIFICATION } from "@/lib/seo";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const elMessiri = El_Messiri({
  variable: "--font-el-messiri",
  subsets: ["arabic"],
});

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic"],
  weight: ["400", "500", "700"],
});

const baseUrl = SITE_URL;

export const viewport: Viewport = {
  themeColor: "#b89047",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: "Wedding Dresses | فساتين الزفاف والسواريه والتفصيل",
    template: "%s | Wedding Dresses",
  },
  description:
    "اكتشفي فستان أحلامكِ معنا. نقدم مجموعة راقية من فساتين السواريه والزفاف والتفصيل بأدق التفاصيل وأجود الخامات في القاهرة والمنصورة والزقازيق.",
  verification: {
    google: GOOGLE_SITE_VERIFICATION,
  },
  keywords: [
    "فساتين زفاف",
    "فساتين سواريه",
    "تفصيل فساتين",
    "فساتين خطوبة",
    "سكند لوك",
    "أتيليه فساتين",
    "فساتين المنصورة",
    "فساتين القاهرة",
    "فساتين الزقازيق",
    "Wedding Dresses",
    "Bridal Wear",
    "Soirée Dresses",
    "Custom Couture",
  ],
  authors: [{ name: "Wedding Dresses" }],
  creator: "Wedding Dresses",
  publisher: "Wedding Dresses",
  category: "Fashion & Bridal",
  alternates: {
    canonical: "./",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Wedding Dresses | فساتين الزفاف والسواريه",
    description:
      "اكتشفي فستان أحلامكِ معنا. نقدم مجموعة راقية من فساتين السواريه والزفاف والتفصيل بأدق التفاصيل وأجود الخامات.",
    url: baseUrl,
    siteName: SITE_NAME,
    images: [
      {
        url: "/images/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Wedding Dresses - فساتين الزفاف والسواريه والتفصيل",
      },
    ],
    locale: "ar_EG",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wedding Dresses | فساتين الزفاف والسواريه",
    description:
      "اكتشفي فستان أحلامكِ معنا. نقدم مجموعة راقية من فساتين السواريه والزفاف والتفصيل.",
    images: ["/images/hero.jpg"],
  },
  icons: {
    icon: "/icon.png",
    apple: "/logo.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Wedding Dresses",
    url: baseUrl,
    logo: `${baseUrl}/logo.png`,
    description:
      "مجموعة راقية من فساتين السواريه والزفاف والتفصيل بأدق التفاصيل وأجود الخامات.",
    sameAs: [
      "https://www.facebook.com/share/19ew9j8G9Z/?mibextid=wwXIfr",
      "https://www.instagram.com/mohamed_emara.official",
      "https://www.tiktok.com/@wedding_dresses_bridal",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+201070002203",
      contactType: "customer service",
      availableLanguage: ["Arabic", "English"],
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Wedding Dresses",
    url: baseUrl,
    inLanguage: "ar-EG",
  };

  return (
    <html
      lang="ar"
      dir="rtl"
      className={cn(
        "scroll-smooth",
        "antialiased",
        elMessiri.variable,
        tajawal.variable,
        "font-sans",
        geist.variable,
      )}
    >
      <head>
        <JsonLd data={organizationSchema} />
        <JsonLd data={websiteSchema} />
      </head>
      <body className="flex flex-col min-h-screen bg-var(--color-background-alt) text-var(--color-foreground) font-sans">
        <LenisProvider>
          <Header />

          {/* Main Content */}
          <main className="flex-1 w-full flex flex-col relative">
            {children}
          </main>

          <Footer />
        </LenisProvider>
      </body>
    </html>
  );
}

