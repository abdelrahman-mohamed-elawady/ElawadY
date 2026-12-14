
import Link from "next/link";

interface CampaignContentProps {
  heading: string;
  description: string;
  buttonText: string;
  buttonLink: string;
}

export default function CampaignContent({
  heading,
  description,
  buttonText,
  buttonLink,
}: CampaignContentProps) {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center text-center text-white ">

      <h2 className=" font-light tracking-[0.10em] uppercase text-[20px] md:text-[36px]">
        {heading}
      </h2>

      <p className=" font-light mt-2 text-[13px] md:text-[16px]">
        {description}
      </p>

      <Link
        href={buttonLink}
        className="border border-white  font-light tracking-widest uppercase transition-colors duration-300 hover:bg-white hover:text-black mt-3  px-6 py-2 text-[10px] md:mt-5 md:text-[12px] md:px-10 md:py-2 "
      >
        {buttonText}
      </Link>

    </div>
  );
}
