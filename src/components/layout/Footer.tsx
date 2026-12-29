import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-white border-t border-(--color-primary-active) py-6">
      <div className="container 2xl:max-w-360 mx-auto px-6 md:px-12 flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p
          className="text-(--color-foreground-muted) text-[15px] text-center font-sans order-3 lg:order-1"
          dir="rtl"
        >
          Wedding Dresses - جميع الحقوق محفوظة . {new Date().getFullYear()}{" "}
          &copy;
        </p>

        {/* Internal SEO Navigation Links */}
        <nav
          aria-label="روابط سريعة"
          dir="rtl"
          className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-sans text-(--color-foreground-muted) order-2"
        >
          <Link
            href="/branches/wedding"
            className="hover:text-(--color-primary) transition-colors"
          >
            فساتين زفاف
          </Link>
          <Link
            href="/branches/soiree"
            className="hover:text-(--color-primary) transition-colors"
          >
            سواريه
          </Link>
          <Link
            href="/branches/tailoring"
            className="hover:text-(--color-primary) transition-colors"
          >
            تفصيل
          </Link>
          <Link
            href="/store-placement"
            className="hover:text-(--color-primary) transition-colors"
          >
            فروعنا
          </Link>
          <Link
            href="/contact"
            className="hover:text-(--color-primary) transition-colors"
          >
            حجز موعد
          </Link>
        </nav>

        {/* Logo & Title */}
        <Link
          href="/"
          className="flex items-center gap-3 order-1 lg:order-3"
        >
          <div className="text-[20px] font-serif font-medium text-foreground">
            Wedding Dresses
          </div>
          <div className="w-12 h-12 relative rounded-full overflow-hidden flex items-center justify-center shrink-0 bg-black">
            <Image
              src="/logo.png"
              alt="Wedding Dresses Logo"
              fill
              sizes="48px"
              className="object-contain"
            />
          </div>
        </Link>
      </div>
    </footer>
  );
}
