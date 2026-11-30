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
        <div className="relative aspect-[717/877] w-full">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            className="object-contain object-[50%_94%] [mask-image:linear-gradient(to_top,transparent_0%,rgba(0,0,0,0.2)_18%,#000_38%)] [-webkit-mask-image:linear-gradient(to_top,transparent_0%,rgba(0,0,0,0.2)_18%,#000_38%)]"
            sizes="(max-width: 768px) 90vw, 580px"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-[#ebebeb] from-5% via-[#efefef]/85 via-35% to-transparent"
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