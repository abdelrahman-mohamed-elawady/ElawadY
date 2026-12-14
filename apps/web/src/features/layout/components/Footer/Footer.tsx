
import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-[#222222] text-white">

   

       {/* Divider */}
      <div className="mx-5 border-t border-white/20 sm:mx-8 md:mx-12 lg:mx-16" />

    {/* Giant Brand Logo */}
<div className="px-4 pb-4 pt-8 sm:px-8 sm:pt-10 md:px-12 md:pb-6 md:pt-12 lg:px-16">
  <Image
    src="/MEILM-Footer.svg"
    alt="MEILM"
    width={1600}
    height={220}
    sizes="100vw"
    className="h-auto w-full max-w-full object-contain"
  />
</div>

      {/* Copyright */}
      <div className="flex flex-col gap-2 px-5 pb-4 text-[11px] text-white/40 sm:flex-row sm:justify-between sm:px-8 md:px-12 lg:px-16">
        <p>© 2026 MEILM.</p>
        <a
  href="https://www.instagram.com/"
  target="_blank"
  rel="noopener noreferrer"
  className="inline-flex items-center gap-2 text-white/40 transition-colors hover:text-white"
>
  <span>Follow Us</span>

  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r=".7" fill="currentColor" />
  </svg>
</a>
      </div>

    </footer>
  );
}
