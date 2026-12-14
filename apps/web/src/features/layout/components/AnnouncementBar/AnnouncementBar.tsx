
"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const announcements = [
  "WELCOME TO MEILM",
  "WHERE IDEAS TAKE SHAPE",
  "EXPLORE OUR CREATIVE WORLD",
];

export function AnnouncementBar() {
  const pathname = usePathname();
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(
        (previous) => (previous + 1) % announcements.length
      );
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  if (pathname !== "/") return null;

  return (
    <aside className="flex items-center justify-center bg-black text-white h-5 md:h-6.5">
      <p
        key={activeIndex}
        className="animate-announcement text-center font-light tracking-[0.15em] text-[10px] md:text-[12px]"
      >
        {announcements[activeIndex]}
      </p>
    </aside>
  );
}
