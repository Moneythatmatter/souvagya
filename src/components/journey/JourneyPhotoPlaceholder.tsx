import Image from "next/image";

const accent = "#cc5500";

export const JOURNEY_POLAROID_WIDTH = 340;

type JourneyPhotoPlaceholderProps = {
  caption?: string;
  tilt?: "left" | "right";
  className?: string;
  aspectClassName?: string;
  widthClassName?: string;
  frameClassName?: string;
  captionAlign?: "start" | "center" | "end";
  src?: string | undefined;
  alt?: string | undefined;
  frameRef?: (node: HTMLDivElement | null) => void;
};

export function JourneyPhotoPlaceholder({
  caption,
  tilt = "left",
  className = "",
  aspectClassName = "aspect-[4/3]",
  widthClassName = "w-[min(72vw,280px)] sm:w-[340px]",
  frameClassName = "p-2.5 pb-4",
  captionAlign = "center",
  src,
  alt = "",
  frameRef,
}: JourneyPhotoPlaceholderProps) {
  const rotate = tilt === "left" ? "-rotate-[2.5deg]" : "rotate-[2.5deg]";
  const align =
    captionAlign === "start"
      ? "items-start"
      : captionAlign === "end"
        ? "items-end"
        : "items-center";
  const captionShift =
    captionAlign === "start" ? "pl-6" : captionAlign === "end" ? "pr-8" : "";

  return (
    <figure className={`flex flex-col ${align} ${className}`}>
      <div
        ref={frameRef}
        className={`${rotate} bg-white shadow-[0_16px_36px_rgba(0,0,0,0.12)] ${frameClassName}`}
        aria-hidden={!src}
      >
        <div
          className={`relative overflow-hidden ${aspectClassName} ${widthClassName} bg-[#e6e6e6]`}
        >
          {src ? (
            <Image
              src={src}
              alt={alt}
              fill
              className="object-cover object-center"
              sizes={`(max-width: 1024px) 85vw, ${JOURNEY_POLAROID_WIDTH}px`}
            />
          ) : null}
        </div>
      </div>
      {caption ? (
        <figcaption
          className={`mt-3 font-[family-name:var(--font-fasthand)] text-[40px] leading-none ${captionShift}`}
          style={{ color: accent }}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}