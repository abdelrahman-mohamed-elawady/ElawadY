"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { menuLinks } from "./menu-links";

type Props = {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
};

export default function Menu({ isOpen, onToggle, onClose }: Props) {
  const pathname = usePathname();

  return (
    <>
      <button
        type="button"
        onClick={onToggle}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        aria-controls="site-menu"
        className="relative flex items-center justify-center h-8 w-8 md:h-10 md:w-10"
      >
        <span
          className={`absolute bg-black/80 transition-transform duration-300 h-px w-6.5 md:w-12 ${
            isOpen ? "rotate-45" : "-translate-y-[4px] md:-translate-y-[5.5px]"
          }`}
        />

        <span
          className={`absolute bg-black/80 transition-transform duration-300 h-px w-6.5 md:w-12 ${
            isOpen ? "-rotate-45" : "translate-y-[4px] md:translate-y-[5.5px]"
          }`}
        />
      </button>

      <nav
        id="site-menu"
        aria-label="Main menu"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`absolute left-0 top-full w-full grid bg-white border-t border-black/10 transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <ul className="overflow-hidden">
          {menuLinks.map(({ label, href }, i) => (
            <li
              key={href}
              style={{ transitionDelay: isOpen ? `${150 + i * 60}ms` : "0ms" }}
              className={`transition-all duration-500 ${
                isOpen
                  ? "translate-y-0 opacity-100"
                  : "-translate-y-2 opacity-0"
              }`}
            >
              <Link
                href={href}
                onClick={onClose}
                className={`block px-2.5 md:px-3.5 py-3 md:py-4 text-[12px] md:text-[14px] font-light uppercase tracking-[0.12em] transition-colors hover:bg-black/5 ${
                  pathname === href ? "text-black" : "text-black/60"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  );
}
