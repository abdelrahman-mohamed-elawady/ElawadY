import CategoryBanner from "./CategoryBanner";
import ProjectGrid from "./ProjectGrid";
import type { Category } from "../types/category";
import type { Project } from "../types/project";

interface CategoryPageProps {
  category: Category;
  projects: Project[];
}

export default function CategoryPage({ category, projects }: CategoryPageProps) {
  return (
    <main className="w-full">
      <CategoryBanner image={category.bannerImage} name={category.name} />

      <section className="px-5 py-10 md:px-16 md:py-14">
        <h1 className="text-2xl font-normal md:text-3xl">{category.name}</h1>
        <p className="mb-9 mt-3 max-w-2xl text-sm leading-6 text-neutral-500 md:mb-12">
          {category.description}
        </p>
        <ProjectGrid projects={projects} />
      </section>
    </main>
  );
}
