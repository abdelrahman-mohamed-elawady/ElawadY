import Image from "next/image";
import Link from "next/link";
import type { Category } from "@/features/portfolio/types/category";

interface CategoryCardProps {
  category: Category;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group block w-full"
      aria-label={`Explore ${category.name}`}
    >
      <div className="relative aspect-[1/1] overflow-hidden bg-neutral-100">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes="(max-width: 640px) 75vw, (max-width: 1024px) 45vw, 20vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <h3 className="font-light  text-black/80 mt-2 text-[14px] md:mt-3 md:text-[16px]">{category.name}</h3>
    </Link>
  );
}
