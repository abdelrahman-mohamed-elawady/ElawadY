// useAnnouncementBar.ts
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const announcements = [
  "WELCOME TO MEILM",
  "EXPLORE OUR CREATIVE WORLD",
  "BEAUTY IS THOUGHT MADE VISIBLE",
  "WHAT WE MAKE, MAKES US",
] as const;

const ANNOUNCEMENT_INTERVAL = 10000;

const VISIBLE_ON = ["/"];

export function useAnnouncementBar() {
  const pathname = usePathname();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (announcements.length <= 1) return;

    const id = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % announcements.length);
    }, ANNOUNCEMENT_INTERVAL);

    return () => clearInterval(id);
  }, []);

  return {
    isVisible: VISIBLE_ON.includes(pathname),
    activeIndex,
    announcements,
  };
}