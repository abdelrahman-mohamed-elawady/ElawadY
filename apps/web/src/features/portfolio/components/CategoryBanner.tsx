import Image from "next/image";

interface CategoryBannerProps {
  image: string;
  name: string;
}

export default function CategoryBanner({ image, name }: CategoryBannerProps) {
  return (
    <div className="relative h-[42svh] min-h-64 w-full overflow-hidden bg-neutral-100 md:h-[62svh]">
      <Image
        src={image}
        alt={`${name} banner`}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
    </div>
  );
}
