"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef } from "react";
import { categories } from "./categories.config";
import CategoryCard from "./CategoryCard";

export default function CategoriesSection() {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    scrollRef.current?.scrollBy({
      left: direction === "left" ? -400 : 400,
      behavior: "smooth",
    });
  };

  return (
    <section id="categories" className="w-full px-5 py-10 md:px-10 md:py-20">
      <div className="flex items-center justify-between mb-5 md:mb-10">
        {/* Section Heading */}
        <div className="flex flex-col gap-1">
          <h2 className="text-[20px] font-light md:text-[26px]">
            Explore by Category
          </h2>
        </div>

        {/* Navigation Arrows */}
        <div className="hidden [@media(hover:hover)]:flex items-center gap-5">
          <button
            type="button"
            onClick={() => scroll("left")}
            aria-label="Previous categories"
            className="text-neutral-500 transition-colors hover:text-black"
          >
            <ChevronLeft className="size-6 md:size-8" strokeWidth={1} />
          </button>

          <button
            type="button"
            onClick={() => scroll("right")}
            aria-label="Next categories"
            className="text-neutral-500 transition-colors hover:text-black"
          >
            <ChevronRight className="size-6 md:size-8" strokeWidth={1} />
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="scrollbar-hide flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth"
      >
        {categories.map((category) => (
          <div
            key={category.id}
           className=" shrink-0 snap-start  w-[180px] md:w-[300px] lg:w-[350px]"
          >
            <CategoryCard category={category} />
          </div>
        ))}
      </div>
    </section>
  );
}
