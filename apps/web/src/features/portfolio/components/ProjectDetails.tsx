import Image from "next/image";
import Link from "next/link";
import type { Project } from "../types/project";

interface ProjectDetailsProps {
  project: Project;
}

export default function ProjectDetails({ project }: ProjectDetailsProps) {
  return (
    <main className="w-full">
      <section className="px-5 pb-10 pt-12 md:px-16 md:pb-14 md:pt-20">
        <Link
          href="/#challenges"
          className="text-xs uppercase tracking-[0.14em] text-neutral-500 transition-colors hover:text-black"
        >
          Back to category
        </Link>

        <div className="mt-8 flex flex-col justify-between gap-6 md:mt-12 md:flex-row md:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-neutral-500">
              {project.year}{project.role ? ` — ${project.role}` : ""}
            </p>
            <h1 className="mt-3 text-3xl font-normal md:text-5xl">
              {project.title}
            </h1>
          </div>
          <p className="max-w-xl text-sm leading-7 text-neutral-600 md:text-base">
            {project.description}
          </p>
        </div>
      </section>

      <section className="space-y-3 px-3 pb-16 md:space-y-5 md:px-5">
        {project.gallery.map((image, index) => (
          <div
            key={`${project.slug}-${index}`}
            className={`relative w-full overflow-hidden bg-neutral-100 ${
              index === 0 ? "aspect-[16/9]" : "aspect-[4/5] md:aspect-[16/9]"
            }`}
          >
            <Image
              src={image}
              alt={`${project.title}, view ${index + 1}`}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
        ))}
      </section>
    </main>
  );
}
