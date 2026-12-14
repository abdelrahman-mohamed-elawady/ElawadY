"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useMenu } from "./hooks/useMenu";

export default function Header() {
  const { isOpen, toggleMenu } = useMenu();

  const pathname = usePathname();
  const isHomePage = pathname === "/";

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const isWhite = !isHomePage || isScrolled;

  return (
    <header
      className={`sticky top-0 z-[100] -mb-10 md:-mb-15 grid grid-cols-[1fr_auto_1fr] items-center text-black w-full h-10 px-2.5 md:h-15 md:px-3.5 transition-colors duration-300 ${
        isWhite ? "bg-white" : "bg-transparent"
      }`}
    >
      {/* Left: Menu */}
      <div className="flex items-center justify-start">
        <button
          type="button"
          onClick={toggleMenu}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="relative flex items-center justify-center h-8 w-8 md:h-10 md:w-10"
        >
          <span
            className={`absolute bg-black/80 transition-transform duration-300 h-px w-6.5 md:w-9 ${
              isOpen ? "rotate-45" : "-translate-y-[4px] md:-translate-y-[5px]"
            }`}
          />

          <span
            className={`absolute bg-black/80 transition-transform duration-300 h-px w-6.5 md:w-9 ${
              isOpen ? "-rotate-45" : "translate-y-[4px] md:translate-y-[5px]"
            }`}
          />
        </button>
      </div>

      {/* Center: Logo */}
      <Link href="/" className="flex items-center justify-center">
        <Image
          src="/MEIL.svg"
          alt="MEILM"
          width={80}
          height={20}
          priority
          className="h-[15px] w-[60px] md:h-[25px] md:w-[100px]"
        />
      </Link>

      {/* Right: Actions */}
      <div className="flex items-center justify-end"></div>
    </header>
  );
}
