import Image from "next/image";
import Link from "next/link";
import {
  MapPin,
  Phone,
  Clock,
  PhoneCall,
  Map,
  MessageCircle,
} from "lucide-react";

export interface BranchData {
  id: string;
  type: string;
  name: string;
  city: string;
  address: string;
  phone: string;
  hours: string;
  whatsappLink: string;
  googleMapsLink: string;
  phoneLink: string;
  lat?: number;
  lng?: number;
}

interface BranchPageProps {
  heroTag: string;
  heroTitle: string;
  heroDescription: string;
  heroImage: string;
  socialLinks: {
    instagram?: string;
    facebook?: string;
    tiktok?: string;
    whatsapp?: string;
  };
  sectionTag: string;
  sectionTitle: string;
  sectionDescription: string;
  branches: BranchData[];
  searchLocation?: string;
}

export function BranchPage({
  heroTag,
  heroTitle,
  heroDescription,
  heroImage,
  socialLinks,
  sectionTag,
  sectionTitle,
  sectionDescription,
  branches,
  searchLocation,
}: BranchPageProps) {
  return (
    <div className="flex flex-col min-h-screen bg-white" dir="rtl">
      {/* Hero Section */}
      <section className="relative w-full h-100 md:h-134.75 overflow-hidden">
        <Image
          src={heroImage}
          alt={heroTitle}
          fill
          className="object-cover"
          priority
        />
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-linear-to-l from-black/70 via-black/30 to-transparent" />

        <div className="absolute inset-0 container 2xl:max-w-360 mx-auto px-6 lg:px-12 flex flex-col justify-center items-start text-white">
          <div className="bg-(--color-primary) px-5 py-2 rounded-full mb-4">
            <span className="font-serif text-3.5 uppercase tracking-wider">
              {heroTag}
            </span>
          </div>

          <h1 className="font-serif text-12 md:text-15 font-semibold mb-4">
            {heroTitle}
          </h1>

          <p className="font-sans font-medium text-5 md:text-6 text-white/85 max-w-114 leading-relaxed mb-6">
            {heroDescription}
          </p>

          <div className="flex gap-4 items-center">
            {socialLinks.instagram && (
              <a
                href={socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-(--color-primary) transition-colors"
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
            )}
            {socialLinks.facebook && (
              <a
                href={socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-(--color-primary) transition-colors"
              >
                <svg
                  className="w-5 h-5 text-white"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
            )}
            {socialLinks.tiktok && (
              <a
                href={socialLinks.tiktok}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-(--color-primary) transition-colors"
              >
                {/* TikTok SVG placeholder */}
                <svg
                  className="w-5 h-5 text-white"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.01.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 2.25-.9 4.54-2.5 6.13-1.61 1.6-3.87 2.45-6.14 2.37-2.32-.07-4.56-.99-6.18-2.6-1.64-1.63-2.52-3.88-2.48-6.18.03-2.31.95-4.53 2.58-6.15 1.65-1.62 3.91-2.47 6.22-2.37v4.06c-1.22-.05-2.43.34-3.32 1.15-.9.81-1.38 2.02-1.32 3.25.06 1.22.65 2.36 1.6 3.09.95.73 2.19 1.01 3.39.77 1.2-.24 2.22-.96 2.82-2.02.61-1.07.82-2.32.58-3.51-.01-4.71-.01-9.42-.01-14.13z" />
                </svg>
              </a>
            )}
            {socialLinks.whatsapp && (
              <a
                href={socialLinks.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center hover:bg-(--color-primary) transition-colors"
              >
                <MessageCircle className="w-5 h-5 text-white" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Content Section */}
      <section className="w-full">
        <div className="bg-(--color-background-alt) border-b border-(--color-border) py-5">
          <div className="container 2xl:max-w-360 mx-auto px-6 lg:px-12 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-(--color-foreground-muted)">
              <span className="font-sans text-3.5 font-medium">
                {branches.length} فرع متاح
              </span>
            </div>
            <Link
              href="/"
              className="flex items-center gap-2 border border-(--color-primary) text-(--color-primary) px-5 py-2.5 rounded-full hover:bg-white transition-colors font-sans text-3.5 font-medium"
            >
              <span>العودة للرئيسية</span>
            </Link>
          </div>
        </div>

        <div className="py-24 container 2xl:max-w-360 mx-auto px-6 lg:px-12 flex flex-col items-center">
          {/* Section Header */}
          <div className="flex flex-col items-center gap-2 mb-14 text-center">
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-(--color-primary)" />
              <span className="font-sans text-5 text-(--color-primary) uppercase">
                {sectionTag}
              </span>
              <div className="h-px w-8 bg-(--color-primary)" />
            </div>
            <h2 className="font-serif text-12 font-semibold text-(--color-foreground)">
              {sectionTitle}
            </h2>
            <p className="font-sans text-4 text-(--color-foreground-muted)">
              {sectionDescription}
            </p>
          </div>

          {/* Branches Grid */}
          <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {branches.map((branch) => (
              <div
                key={branch.id}
                className="bg-white border border-(--color-primary) rounded-[20px] p-4.25 flex flex-col gap-2 w-full"
                dir="ltr"
              >
                <div className="w-full">
                  <div className="flex flex-col gap-1 items-end justify-center w-full">
                    <div className="flex items-center justify-between w-full">
                      <div className="flex gap-2 items-center">
                        <div className="bg-[#f7efe3] text-(--color-primary) px-4 py-1.5 rounded-full font-sans text-3.5">
                          {branch.type}
                        </div>
                        {searchLocation &&
                          (branch.city.includes(searchLocation) ||
                            searchLocation.includes(branch.city)) && (
                            <div className="bg-green-100 text-green-700 border border-green-200 px-3 py-1.5 rounded-full font-sans font-bold text-3">
                              الأقرب إليك
                            </div>
                          )}
                      </div>
                      <h3
                        className="font-serif text-6 font-semibold text-(--color-foreground) text-right"
                        dir="rtl"
                      >
                        {branch.name}
                      </h3>
                    </div>

                    <div className="flex items-center justify-end gap-2 w-full text-(--color-foreground-muted)">
                      <span className="font-sans text-4 text-right">
                        {branch.city}
                      </span>
                      <MapPin className="w-4 h-4 shrink-0" />
                    </div>
                  </div>
                </div>

                <div className="border-t border-(--color-border) pt-2.25 pb-2 flex flex-col gap-2 mt-1">
                  <div className="flex items-center justify-end gap-2 text-(--color-foreground-muted)">
                    <span className="font-sans text-3.5 leading-relaxed text-right">
                      {branch.address}
                    </span>
                    <Map className="w-4 h-4 shrink-0" />
                  </div>
                  <div className="flex items-center justify-end gap-2 text-(--color-foreground-muted)">
                    <span className="font-sans text-3.5 text-right" dir="ltr">
                      {branch.phone}
                    </span>
                    <Phone className="w-4 h-4 shrink-0" />
                  </div>
                  <div className="flex items-center justify-end gap-2 text-(--color-foreground-muted)">
                    <span className="font-sans text-3.5 text-right">
                      {branch.hours}
                    </span>
                    <Clock className="w-4 h-4 shrink-0" />
                  </div>
                </div>

                <div className="flex items-center justify-center gap-2 mt-1 w-full">
                  <a
                    href={branch.phoneLink}
                    className="flex-1 flex items-center justify-center gap-2 border border-(--color-primary) text-(--color-primary) h-10 rounded-full hover:bg-(--color-background-alt) transition-colors font-sans text-3 tracking-0.09"
                  >
                    اتصال مباشر
                    <PhoneCall className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={branch.googleMapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 border border-(--color-primary) text-(--color-primary) h-10 rounded-full hover:bg-(--color-background-alt) transition-colors font-sans text-3 tracking-0.09"
                  >
                    خرائط Google
                    <MapPin className="w-3.5 h-3.5" />
                  </a>
                  <a
                    href={branch.whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-(--color-primary) text-white h-10 rounded-full hover:bg-primary/90 transition-colors font-sans text-3 font-bold tracking-0.09"
                  >
                    واتساب
                    <MessageCircle className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
