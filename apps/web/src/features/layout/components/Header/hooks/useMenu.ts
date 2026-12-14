
"use client";

import { useState } from "react";

export function useMenu() {
  const [isOpen, setIsOpen] = useState(false);

  // Toggle menu
  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  // Close menu
  const closeMenu = () => {
    setIsOpen(false);
  };

  // Open menu
  const openMenu = () => {
    setIsOpen(true);
  };

  return {
    isOpen,
    toggleMenu,
    closeMenu,
    openMenu,
  };
}
