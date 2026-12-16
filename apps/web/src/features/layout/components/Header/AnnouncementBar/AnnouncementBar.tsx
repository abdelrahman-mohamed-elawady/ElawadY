"use client";

import { useAnnouncementBar } from "./useAnnouncementBar";

export default function AnnouncementBar() {
  const { isVisible, activeIndex, announcements } = useAnnouncementBar();

  if (!isVisible) return null;

  return (
    <aside className="relative flex items-center justify-center overflow-hidden bg-black text-white h-6 md:h-8">
      {announcements.map((text, i) => (
        <p
          key={text}
          aria-hidden={i !== activeIndex}
          className={`absolute inset-x-0 text-center font-light tracking-[0.10em] text-[11px] md:tracking-[0.15em] md:text-[12px] transition-opacity duration-1000 ease-in-out motion-reduce:transition-none ${
            i === activeIndex ? "opacity-100" : "opacity-0"
          }`}
        >
          {text}
        </p>
      ))}
    </aside>
  );
}