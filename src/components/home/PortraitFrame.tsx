import Image from "next/image";

type PortraitFrameProps = {
  src: string;
  alt: string;
  variant?: "hero" | "story";
  priority?: boolean;
  className?: string;
};

export function PortraitFrame({
  src,
  alt,
  variant = "hero",
  priority = false,
  className = "",
}: PortraitFrameProps) {
  const isHero = variant === "hero";

  if (isHero) {
    return (
      <div className={`relative w-full ${className}`}>
        <div className="relative aspect-[1.12/1] w-full overflow-hidden">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            className="object-cover object-[50%_2%]"
            sizes="(max-width: 768px) 100vw, 900px"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[16%] bg-gradient-to-t from-[#efefef] via-[#efefef]/70 to-transparent lg:hidden"
            aria-hidden
          />
        </div>
      </div>
    );
  }

  return (
    <div className={`relative aspect-square w-full bg-white ${className}`}>
      <div className="relative m-3 aspect-square overflow-hidden bg-[#efefef]">
        <Image
          src={src}
          alt={alt}
          fill
          className="object-cover object-center"
          sizes="(max-width: 768px) 80vw, 420px"
        />
      </div>
    </div>
  );
}