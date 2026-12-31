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
    src: "/images/new-images/gallery-chandrababu-naidu.webp",
    alt: "Dr. Souvagya Mohapatra presenting a memento to Andhra Pradesh Chief Minister N. Chandrababu Naidu",
    aspect: 1040 / 753,
  },
  {
    id: "dharmendra-pradhan-award",
    src: "/images/new-images/gallery-dharmendra-pradhan-award.webp",
    alt: "Dr. Souvagya Mohapatra receiving the Times Business Awards Odisha 2026 from Union Minister Shri Dharmendra Pradhan",
    aspect: 1968 / 1501,
  },
  {
    id: "evening-event",
    src: "/images/new-images/gallery-evening-event.webp",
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
    src: "/images/new-images/gallery-amitabh-jaya-bachchan.webp",
    alt: "Dr. Souvagya Mohapatra with Amitabh Bachchan and Jaya Bachchan",
    aspect: 1600 / 1142,
  },
  {
    id: "sri-sri-ravi-shankar",
    src: "/images/new-images/gallery-sri-sri-ravi-shankar.webp",
    alt: "Dr. Souvagya Mohapatra and family with Sri Sri Ravi Shankar",
    aspect: 1600 / 1066,
  },
  {
    id: "dignitary-welcome",
    src: "/images/new-images/gallery-dignitary-welcome.webp",
    alt: "Dr. Souvagya Mohapatra welcoming a visiting dignitary",
    aspect: 1280 / 959,
  },
  {
    id: "shah-rukh-khan",
    src: "/images/new-images/gallery-shah-rukh-khan.webp",
    alt: "Dr. Souvagya Mohapatra with Shah Rukh Khan",
    aspect: 1549 / 1986,
  },
  {
    id: "sachin-tendulkar",
    src: "/images/new-images/gallery-sachin-tendulkar.webp",
    alt: "Dr. Souvagya Mohapatra welcoming Sachin Tendulkar",
    aspect: 1218 / 1132,
  },
  {
    id: "kapil-dev",
    src: "/images/new-images/gallery-kapil-dev.webp",
    alt: "Dr. Souvagya Mohapatra with Kapil Dev",
    aspect: 1600 / 1200,
  },
  {
    id: "baba-ramdev",
    src: "/images/new-images/gallery-baba-ramdev.webp",
    alt: "Dr. Souvagya Mohapatra with Baba Ramdev",
    aspect: 1600 / 1167,
  },
  {
    id: "tshering-tobgay",
    src: "/images/new-images/gallery-tshering-tobgay.webp",
    alt: "Dr. Souvagya Mohapatra presenting a memento to Bhutan Prime Minister Tshering Tobgay",
    aspect: 1600 / 1200,
  },
  {
    id: "mohan-charan-majhi",
    src: "/images/new-images/gallery-mohan-charan-majhi.webp",
    alt: "Dr. Souvagya Mohapatra presenting a memento to Odisha Chief Minister Mohan Charan Majhi",
    aspect: 1280 / 853,
  },
  {
    id: "hemant-soren",
    src: "/images/new-images/gallery-hemant-soren.webp",
    alt: "Dr. Souvagya Mohapatra with Jharkhand Chief Minister Hemant Soren",
    aspect: 905 / 989,
  },
  {
    id: "revanth-reddy",
    src: "/images/new-images/gallery-revanth-reddy.webp",
    alt: "Dr. Souvagya Mohapatra with Telangana Chief Minister A. Revanth Reddy",
    aspect: 460 / 314,
  },
  {
    id: "celeb-guest-1",
    src: "/images/new-images/gallery-celeb-guest-1.webp",
    alt: "Dr. Souvagya Mohapatra with a guest",
    aspect: 980 / 1600,
  },
  {
    id: "celeb-guest-2",
    src: "/images/new-images/gallery-celeb-guest-2.webp",
    alt: "Dr. Souvagya Mohapatra with a guest at a resort",
    aspect: 1077 / 1600,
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
