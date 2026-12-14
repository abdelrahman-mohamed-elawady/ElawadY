import { notFound } from "next/navigation";
import ProjectDetails from "@/features/portfolio/components/ProjectDetails";
import { projects } from "@/features/portfolio/data/projects.data";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) notFound();

  return <ProjectDetails project={project} />;
}
