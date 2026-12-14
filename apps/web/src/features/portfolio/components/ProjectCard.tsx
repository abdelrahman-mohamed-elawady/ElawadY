import Image from "next/image";
import Link from "next/link";
import type { Project } from "../types/project";

interface ProjectCardProps {
  project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block">
      <div className="relative aspect-[4/4] overflow-hidden bg-neutral-100">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </div>
      <div className=" flex items-baseline justify-between  mt-2 gap-2  mt-4 md:gap-4">
        <h2 className="text-black/80 font-light text-[14px] md:text-[16px]">{project.title}</h2>
       
      </div>
    </Link>
  );
}
