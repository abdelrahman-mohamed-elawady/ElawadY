import Image from "next/image";
import { projects } from "@/features/portfolio/data/projects.data";
import ProjectCard from "@/features/portfolio/components/ProjectCard";

export function ChallengesSection() {
  return (
    <section
      id="challenges"
      className="bg-white px-2.5 py-10  md:px-5 md:py-20"
    >
      <div className="relative  overflow-hidden bg-neutral-100 -mx-2.5 -my-10 mb-5  h-[35vh] md:-mx-5 md:-py-20 md:mb-10 md:h-[55vh]  ">
        <Image
          src="/images/banners/challenges.svg"
          alt="A visual showcase of challenging creative projects"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className=" flex flex-col gap-2 mb-5 md:gap-4 md:mb-10">
        <div>
          <h1 className="text-[20px] font-light leading-tight md:text-[26px]">
            The Greatest Challenges
          </h1>
        </div>

        <p className="max-w-xl text-[13px] leading-7 text-neutral-600 md:text-[16px]">
          We embrace ideas that challenge us to think differently
        </p>
      </div>

      <div className=" grid grid-cols-2 gap-x-1.25 gap-y-2.5 -mx-2.5  md:-mx-5  md:grid-cols-4 md:gap-x-2.5 md:gap-y-5">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
