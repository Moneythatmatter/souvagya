import Image from "next/image";

const accent = "#cc5500";

type ScrapbookFrameProps = {
  src?: string;
  alt?: string;
  caption?: string;
  className?: string;
};

export function ScrapbookFrame({
  src,
  alt = "",
  caption,
  className = "",
}: ScrapbookFrameProps) {
  return (
    <figure className={`flex flex-col items-center ${className}`}>
      <div className="rotate-[5deg] bg-white px-5 pt-5 pb-8 shadow-[0_10px_28px_rgba(0,0,0,0.1)]">
        <div className="border-[9px] border-[#3a3f48] bg-[#3a3f48] p-[3px]">
          <div className="border border-[#c9a227] bg-[#c9a227] p-[2px]">
            <div
              className="relative block aspect-[5/4] w-[min(100vw-3.5rem,340px)] bg-[#d4d4d4] sm:w-[380px] lg:w-[420px]"
              role={src ? undefined : "img"}
              aria-label={src ? undefined : alt || "Photo placeholder"}
            >
              {src ? (
                <Image
                  src={src}
                  alt={alt}
                  fill
                  className="object-cover object-center"
                  sizes="(max-width: 768px) 85vw, 420px"
                />
              ) : null}
            </div>
          </div>
        </div>
      </div>
      {caption ? (
        <figcaption
          className="mt-8 rotate-0 text-center font-[family-name:var(--font-fasthand)] text-[1.75rem] leading-none sm:text-[2rem]"
          style={{ color: accent }}
        >
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}