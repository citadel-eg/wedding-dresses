import Image from "next/image";
import Link from "next/link";

const InstagramIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);
const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);
const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
  </svg>
);
const TikTokIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export function Footer() {
  return (
    <footer className="bg-white border-t border-(--color-primary-active) pt-6.25 pb-6">
      <div className="container 2xl:max-w-360 mx-auto px-6 md:px-12 flex flex-col gap-10">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-6">
          {/* Social Icons - Left */}
          <div className="flex gap-2.25 items-center order-2 md:order-1">
            <Link
              href="#"
              className="w-6 h-6 flex items-center justify-center rounded-full border border-(--color-primary) text-(--color-primary) hover:bg-(--color-primary) hover:text-white transition-colors"
            >
              <InstagramIcon className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="#"
              className="w-6 h-6 flex items-center justify-center rounded-full border border-(--color-primary) text-(--color-primary) hover:bg-(--color-primary) hover:text-white transition-colors"
            >
              <TikTokIcon className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="#"
              className="w-6 h-6 flex items-center justify-center rounded-full border border-(--color-primary) text-(--color-primary) hover:bg-(--color-primary) hover:text-white transition-colors"
            >
              <WhatsAppIcon className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="#"
              className="w-6 h-6 flex items-center justify-center rounded-full border border-(--color-primary) text-(--color-primary) hover:bg-(--color-primary) hover:text-white transition-colors"
            >
              <FacebookIcon className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Logo & Title - Right */}
          <div className="flex items-center gap-3 order-1 md:order-2">
            <div className="text-5 font-serif font-medium text-foreground">
              Wedding Dresses
            </div>
            <div className="w-12 h-12 relative rounded-full overflow-hidden flex items-center justify-center shrink-0 bg-black">
              <Image
                src="/logo.webp"
                alt="Wedding Dresses Logo"
                fill
                sizes="48px"
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* Bottom Section - Copyright */}
        <div className="border-t border-[rgba(201,162,75,0.1)] pt-6.25 flex items-center justify-center">
          <p
            className="text-(--color-foreground-muted) text-4 text-center font-sans"
            dir="rtl"
          >
            Wedding Dresses-جميع الحقوق محفوظة . 2026 &copy;
          </p>
        </div>
      </div>
    </footer>
  );
}
