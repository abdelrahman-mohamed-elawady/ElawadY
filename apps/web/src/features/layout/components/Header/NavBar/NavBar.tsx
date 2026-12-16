"use client";

import Image from "next/image";
import Link from "next/link";
import { useNavBar } from "./hooks/useNavBar";
import Menu from "./Menu";

export default function NavBar() {
  const { isOpen, toggleMenu, closeMenu, isWhite } = useNavBar();

  return (
    <header
      className={`sticky top-0 z-[100] -mb-10 md:-mb-15 grid grid-cols-[1fr_auto_1fr] items-center text-black w-full h-10 px-2.5 md:h-15 md:px-3.5 transition-colors duration-300 ${
        isWhite ? "bg-white" : "bg-transparent"
      }`}
    >
      <div className="flex items-center justify-start">
        <Menu isOpen={isOpen} onToggle={toggleMenu} onClose={closeMenu} />
      </div>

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

      <div className="flex items-center justify-end" />
    </header>
  );
}