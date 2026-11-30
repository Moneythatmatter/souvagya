import Image from "next/image";

type PolaroidPhotoProps = {
  src: string;
  alt: string;
  caption?: string;
  tilt?: "left" | "right";
  sizes?: string;
  className?: string;
  imageClassName?: string;
};

const accent = "#cc5500";

export function PolaroidPhoto({
  src,
  alt,
  caption,
  tilt = "left",
  sizes = "(max-width: 768px) 80vw, 320px",
  className = "",
  imageClassName = "block w-[min(100%,280px)] aspect-[4/5] sm:w-[300px]",
}: PolaroidPhotoProps) {
  const rotate = tilt === "left" ? "-rotate-[3deg]" : "rotate-[3deg]";

  return (
    <figure className={`inline-flex flex-col items-center ${className}`}>
      <div
        className={`bg-white p-2 pb-6 shadow-[0_4px_14px_rgba(0,0,0,0.08)] ${rotate}`}
      >
        <div
          className={`relative shrink-0 overflow-hidden bg-[#e8e8e8] ${imageClassName}`}
        >
          <Image
            src={src}
            alt={alt}
            fill
            className="object-cover object-center"
            sizes={sizes}
          />
        </div>
      </div>
      {caption ? (
        <figcaption
          className="mt-4 font-[family-name:var(--font-fasthand)] text-[40px]"
          style={{ color: accent }}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}