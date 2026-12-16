import { usePathname } from "next/navigation";
import { useMenu } from "./useMenu";
import { useScrolled } from "./useScrolled";

export function useNavBar() {
  const { isOpen, toggleMenu, closeMenu } = useMenu();
  const isScrolled = useScrolled();
  const isHomePage = usePathname() === "/";

  const isWhite = !isHomePage || isScrolled || isOpen;

  return { isOpen, toggleMenu, closeMenu, isWhite };
}