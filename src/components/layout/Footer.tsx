import Image from "next/image";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-white border-t border-(--color-primary-active) py-6">
      <div className="container 2xl:max-w-360 mx-auto px-6 md:px-12 flex flex-col lg:flex-row-reverse items-center justify-between gap-4">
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
            href="/dresses"
            className="hover:text-(--color-primary) transition-colors"
          >
            كل الفساتين
          </Link>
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
            href="/branches"
            className="hover:text-(--color-primary) transition-colors"
          >
            فروعنا
          </Link>
          <Link
            href="/why-us"
            className="hover:text-(--color-primary) transition-colors"
          >
            لماذا نحن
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
          <div className="w-12 h-12 relative rounded-[8px] overflow-hidden flex items-center justify-center shrink-0">
            <Image
              src="/brand-logo.png"
              alt="Wedding Dresses Logo"
              fill
              sizes="48px"
              className="object-cover"
            />
          </div>
        </Link>
      </div>

      {/* Citadel Credit */}
      <div className="container 2xl:max-w-360 mx-auto px-6 md:px-12 mt-4 pt-3 border-t border-(--color-border)/60 flex items-center justify-center">
        <a
          href="https://citadel-solution.vercel.app/"
          target="_blank"
          rel="noopener noreferrer"
          dir="ltr"
          className="inline-flex items-center gap-1.5 text-xs text-(--color-foreground-muted) hover:text-(--color-primary-active) transition-colors group"
        >
          <span>Powered by</span>
          <svg
            data-logo-mark="true"
            viewBox="0 0 24 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-3.5 h-[18px] text-(--color-primary-active) group-hover:text-(--color-primary) shrink-0 transition-colors"
            aria-label="Citadel mark"
          >
            <path
              data-logo-tier="1"
              d="M23.8125 27.771H0V31.9923H23.8125V27.771Z"
              fill="currentColor"
            />
            <path
              data-logo-tier="2"
              d="M22.4054 23.9826H1.4071V26.8509H22.4054V23.9826Z"
              fill="currentColor"
            />
            <path
              data-logo-tier="3"
              d="M21.0524 20.3025H2.76009V23.1167H21.0524V20.3025Z"
              fill="currentColor"
            />
            <path
              data-logo-tier="4"
              d="M20.0241 16.6221H3.78833V19.4021H20.0241V16.6221Z"
              fill="currentColor"
            />
            <path
              data-logo-tier="5"
              d="M18.9959 12.9961H4.81665V15.7361H18.9959V12.9961Z"
              fill="currentColor"
            />
            <path
              data-logo-tier="6"
              d="M17.9134 9.37012H5.89893V12.0701H17.9134V9.37012Z"
              fill="currentColor"
            />
            <path
              data-logo-tier="7"
              d="M16.8852 5.79883H6.92725V8.39883H16.8852V5.79883Z"
              fill="currentColor"
            />
            <path
              data-logo-tier="8"
              d="M5.89901 0.00774132H9.84972V2.22663H13.9628V0.00774132H17.9135V4.87848H5.89901V0.00774132Z"
              fill="currentColor"
            />
          </svg>
          <span className="font-serif font-semibold tracking-wide text-(--color-foreground) group-hover:text-(--color-primary-active) transition-colors">
            Citadel
          </span>
        </a>
      </div>
    </footer>
  );
}
