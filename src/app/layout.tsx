import type { Metadata } from "next";
import { El_Messiri, Tajawal, Geist } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { LenisProvider } from "@/components/providers/LenisProvider";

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

export const metadata: Metadata = {
  title: "Wedding Dresses | فساتين الزفاف",
  description:
    "اكتشفي فستان أحلامكِ معنا. نقدم مجموعة راقية من فساتين السواريه والزفاف والتفصيل، بخامات فاخرة ولمسة عصرية.",
  keywords: "فساتين زفاف, فساتين سواريه, تفصيل فساتين, أزياء, Wedding Dresses",
  openGraph: {
    title: "Wedding Dresses | فساتين الزفاف",
    description:
      "اكتشفي فستان أحلامكِ معنا. نقدم مجموعة راقية من فساتين السواريه والزفاف والتفصيل.",
    url: "https://weddingdresses.com",
    siteName: "Wedding Dresses",
    images: [
      {
        url: "/logo.webp",
        width: 800,
        height: 600,
      },
    ],
    locale: "ar_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Wedding Dresses | فساتين الزفاف",
    description:
      "اكتشفي فستان أحلامكِ معنا. نقدم مجموعة راقية من فساتين السواريه والزفاف والتفصيل.",
    images: ["/logo.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="ar"
      // dir="rtl"
      className={cn(
        "scroll-smooth",
        "antialiased",
        elMessiri.variable,
        tajawal.variable,
        "font-sans",
        geist.variable,
      )}
    >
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
