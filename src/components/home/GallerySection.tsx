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
    id: "chandrababu-naidu",
    src: "/images/new-images/gallery-chandrababu-naidu.jpg",
    alt: "Dr. Souvagya Mohapatra presenting a memento to Andhra Pradesh Chief Minister N. Chandrababu Naidu",
    aspect: 1040 / 753,
  },
  {
    id: "dharmendra-pradhan-award",
    src: "/images/new-images/gallery-dharmendra-pradhan-award.jpg",
    alt: "Dr. Souvagya Mohapatra receiving the Times Business Awards Odisha 2026 from Union Minister Shri Dharmendra Pradhan",
    aspect: 1968 / 1501,
  },
  {
    id: "evening-event",
    src: "/images/new-images/gallery-evening-event.jpg",
    alt: "Dr. Souvagya Mohapatra with guests at an evening event",
    aspect: 1200 / 1600,
  },
  {
    id: "meeting",
    src: "/images/new-images/Meeting.webp",
    alt: "Dr. Souvagya Mohapatra in conversation with Prime Minister Narendra Modi",
    aspect: 1254 / 1254,
  },
  {
    id: "amitabh-jaya-bachchan",
    src: "/images/new-images/gallery-amitabh-jaya-bachchan.jpg",
    alt: "Dr. Souvagya Mohapatra with Amitabh Bachchan and Jaya Bachchan",
    aspect: 1600 / 1142,
  },
  {
    id: "sri-sri-ravi-shankar",
    src: "/images/new-images/gallery-sri-sri-ravi-shankar.jpg",
    alt: "Dr. Souvagya Mohapatra and family with Sri Sri Ravi Shankar",
    aspect: 1600 / 1066,
  },
  {
    id: "dignitary-welcome",
    src: "/images/new-images/gallery-dignitary-welcome.jpg",
    alt: "Dr. Souvagya Mohapatra welcoming a visiting dignitary",
    aspect: 1280 / 959,
  },
  {
    id: "shah-rukh-khan",
    src: "/images/new-images/gallery-shah-rukh-khan.jpg",
    alt: "Dr. Souvagya Mohapatra with Shah Rukh Khan",
    aspect: 1549 / 1986,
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
