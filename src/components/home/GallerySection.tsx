import Image from "next/image";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { MeltyText } from "@/components/shared/MeltyText";
import { SpatialGallery, type GalleryPhoto } from "./SpatialGallery";

const photos: GalleryPhoto[] = [
  {
    id: "doorway",
    src: "/images/new-images/Doorway.webp",
    alt: "Dr. Souvagya Mohapatra with Ratan Tata",
    aspect: 1086 / 1448,
  },
  {
    id: "group-selfie",
    src: "/images/new-images/group-selfie-lighting.webp",
    alt: "Hospitality industry leaders group selfie",
    aspect: 941 / 1672,
  },
  {
    id: "hotelier-cover",
    src: "/images/new-images/hotelier-india-cover-lighting.webp",
    alt: "Hotelier India December 2023 Jury cover",
    aspect: 1141 / 1378,
  },
  {
    id: "meeting",
    src: "/images/new-images/Meeting.webp",
    alt: "Dr. Souvagya Mohapatra in conversation with Prime Minister Narendra Modi",
    aspect: 1254 / 1254,
  },
  {
    id: "portrait-chair",
    src: "/images/new-images/IMG_3185 (1).JPG.jpeg",
    alt: "Portrait of Dr. Souvagya Mohapatra",
    aspect: 3840 / 5760,
  },
  {
    id: "iihm-fellow",
    src: "/images/new-images/IMG-20210711-WA0229.jpg.jpeg",
    alt: "Fellow of the International Institute of Hotel Management recognition",
    aspect: 1024 / 1280,
  },
  {
    id: "three-person-selfie",
    src: "/images/new-images/three-person-selfie-lighting.webp",
    alt: "Hospitality leaders three-person selfie",
    aspect: 940 / 1673,
  },
];

export function GallerySection() {
  return (
    <section
      id="gallery"
      className="relative overflow-x-clip border-t border-[#efe4d8] bg-[#FBF3EC] px-4 py-16 sm:px-6 lg:px-10 lg:py-24"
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
          className="pointer-events-none mb-10 font-[family-name:var(--font-fasthand)] text-[clamp(2.75rem,7vw,4.5rem)] leading-none text-[#c8c8c8] opacity-35"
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
