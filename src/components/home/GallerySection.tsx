import Image from "next/image";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { MeltyText } from "@/components/shared/MeltyText";
import { SpatialGallery, type GalleryPhoto } from "./SpatialGallery";

const photos: GalleryPhoto[] = [
  {
    id: "podium",
    src: "/images/gallery-podium.png",
    alt: "Speaking at a MAYFAIR podium",
    aspect: 325 / 263,
  },
  {
    id: "handshake",
    src: "/images/gallery-award-three.png",
    alt: "Award presentation on stage",
    aspect: 439 / 262,
  },
  {
    id: "poster",
    src: "/images/gallery-power-list.png",
    alt: "The Power List 2019",
    aspect: 324 / 384,
  },
  {
    id: "stage",
    src: "/images/gallery-trophy.png",
    alt: "Receiving an award on stage",
    aspect: 325 / 263,
  },
  {
    id: "network",
    src: "/images/gallery-network.png",
    alt: "Networking at an industry event",
    aspect: 439 / 262,
  },
  {
    id: "group",
    src: "/images/gallery-group.png",
    alt: "Group photo at a hospitality event",
    aspect: 788 / 388,
  },
  {
    id: "portrait",
    src: "/images/gallery-portrait.png",
    alt: "Portrait at an event",
    aspect: 324 / 549,
  },
];

export function GallerySection() {
  return (
    <section
      id="gallery"
      className="relative overflow-x-clip border-t border-[#efefef] bg-white px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
    >
      <Image
        src="/images/background-image/04-Story-Heritage-Hotel.webp"
        alt=""
        width={1200}
        height={1310}
        className="pointer-events-none absolute top-16 left-0 z-0 hidden w-[clamp(130px,17vw,260px)] opacity-100 mix-blend-multiply select-none md:block"
        sizes="(max-width: 768px) 0px, 260px"
        aria-hidden
      />
      <Image
        src="/images/background-image/05-Story-Garden-Veranda.webp"
        alt=""
        width={1240}
        height={1269}
        className="pointer-events-none absolute top-16 right-0 z-0 hidden w-[clamp(130px,17vw,260px)] opacity-100 mix-blend-multiply select-none md:block"
        sizes="(max-width: 768px) 0px, 260px"
        aria-hidden
      />

      <header className="relative z-10 mx-auto mb-6 max-w-[1400px] text-center sm:mb-8 lg:mb-10">
        <p
          className="pointer-events-none mb-10 font-[family-name:var(--font-fasthand)] text-[clamp(2.75rem,7vw,4.5rem)] leading-none text-[#e8e8e8] opacity-35"
          aria-hidden
        >
          <CalligraphySignature text="gallery" align="center" />
        </p>
        <MeltyText
          text="A life in hospitality. In pictures."
          className="relative -mt-2 text-[58px] leading-none font-medium tracking-tight text-[#111] lg:whitespace-nowrap"
        />
      </header>

      <div className="relative z-10">
        <SpatialGallery photos={photos} />
      </div>
    </section>
  );
}
