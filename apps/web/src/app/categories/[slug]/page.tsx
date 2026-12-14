import { notFound } from "next/navigation";
import { categories } from "@/features/portfolio/data/categories.data";
import { projects } from "@/features/portfolio/data/projects.data";
import CategoryPage from "@/features/portfolio/components/CategoryPage";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const category = categories.find((item) => item.slug === slug);

  if (!category) notFound();

  const categoryProjects = projects.filter(
    (project) => project.categorySlug === category.slug
  );

  return <CategoryPage category={category} projects={categoryProjects} />;
}
