import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-white border-t border-(--color-primary-active) py-6">
      <div className="container 2xl:max-w-360 mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Copyright */}
        <p
          className="text-(--color-foreground-muted) text-[16px] text-center font-sans"
          dir="rtl"
        >
          Wedding Dresses - جميع الحقوق محفوظة . {new Date().getFullYear()}{" "}
          &copy;
        </p>
        {/* Logo & Title */}
        <div className="flex items-center gap-3">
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
        </div>{" "}
      </div>
    </footer>
  );
}
