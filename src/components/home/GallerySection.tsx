import Image from "next/image";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { MeltyText } from "@/components/shared/MeltyText";

const photos = {
  podium: { src: "/images/gallery-podium.png", alt: "Speaking at a MAYFAIR podium" },
  handshake: { src: "/images/gallery-award-three.png", alt: "Award presentation on stage" },
  poster: { src: "/images/gallery-power-list.png", alt: "The Power List 2019" },
  stage: { src: "/images/gallery-trophy.png", alt: "Receiving an award on stage" },
  network: { src: "/images/gallery-network.png", alt: "Networking at an industry event" },
  group: { src: "/images/gallery-group.png", alt: "Group photo at a hospitality event" },
  portrait: { src: "/images/gallery-portrait.png", alt: "Portrait at an event" },
};

function GalleryTile({
  src,
  alt,
  className,
}: {
  src: string;
  alt: string;
  className: string;
}) {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-[#f3f3f3] ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 1024px) 50vw, 360px"
      />
    </div>
  );
}

export function GallerySection() {
  return (
    <section id="gallery" className="border-t border-[#efefef] bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-24">
      <header className="relative mx-auto mb-8 max-w-[1400px] text-center sm:mb-10 lg:mb-12">
        <p
          className="pointer-events-none mb-10 font-[family-name:var(--font-fasthand)] text-[clamp(2.75rem,7vw,4.5rem)] leading-none text-[#e8e8e8] opacity-35"
          aria-hidden
        >
          <CalligraphySignature text="gallery" align="center" />
        </p>
<<<<<<< Updated upstream
        <MeltyText
          text="A life in hospitality. In pictures."
          className="relative -mt-2 text-[clamp(1.7rem,7vw,74.34px)] leading-none font-medium tracking-tight text-[#111] lg:text-[58px] lg:whitespace-nowrap mb-10 lg:mb-30"
        />
=======
        <h2 className="relative -mt-2 mb-10 text-[58px] leading-none font-medium tracking-tight text-[#111] lg:mb-30 lg:whitespace-nowrap">
          A life in hospitality. In pictures.
        </h2>
>>>>>>> Stashed changes
      </header>

      <div className="mx-auto grid max-w-5xl items-start gap-3 sm:gap-4 lg:grid-cols-[509fr_190fr]">
        <div className="grid grid-cols-[215fr_294fr] gap-3 sm:gap-4">
          <GalleryTile {...photos.podium} className="aspect-[215/173]" />
          <GalleryTile {...photos.handshake} className="aspect-[294/173]" />
          <GalleryTile {...photos.stage} className="aspect-[215/167]" />
          <GalleryTile {...photos.network} className="aspect-[294/167]" />
          <GalleryTile {...photos.group} className="col-span-2 aspect-[545/259]" />
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-1">
          <GalleryTile {...photos.poster} className="aspect-[191/255]" />
          <GalleryTile {...photos.portrait} className="aspect-[213/366]" />
        </div>
      </div>
    </section>
  );
}
