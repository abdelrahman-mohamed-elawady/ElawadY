import Image from "next/image";
export function OurStorySection() {
  return (
    <section
      id="our-story"
      className="bg-[#FFFBF6] px-5 py-14 sm:px-8 md:px-10 md:py-20"
    >
      {/* Image */}
      <div className="mt-10 w-full md:mt-14">
        <Image
          src="/MEIL.svg"
          alt="MEILM Our Story"
          width={80}
          height={20}
          
        />
      </div>

      {/* Story */}
      <div className=" mt-10 max-w-5xl">
        <p className="  text-[16px] font-light leading-relaxed text-neutral-800 md:mt-4 md:text-[20px] md:leading-relaxed">
          MEILM began with the belief that every idea has a story worth telling.
          We bring together curiosity and craftsmanship to transform challenges
          into clear, honest, and meaningful visual identities.
        </p>
      </div>

      {/* Signature */}
      <div className="mt-12 w-full md:mt-16">
        <p className=" text-[14px] text-neutral-700 md:text-[16px]">
          We believe in the power of an idea.
        </p>
      </div>
    </section>
  );
}
