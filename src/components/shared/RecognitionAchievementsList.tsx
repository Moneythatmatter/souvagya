"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";
import { LaurelBadge } from "@/components/home/LaurelBadge";

const accent = "#cc5500";

const ACHIEVEMENTS = [
  {
    badge: "HON.",
    title: "Honorary Doctorate",
    body: "ICFAI University, Sikkim. Recognising contributions to hospitality and tourism.",
    images: [
      {
        src: "/images/recognition-cert-doctorate.webp",
        alt: "ICFAI University doctorate certificate",
        width: 211,
        height: 281,
        className: "h-auto w-[280px] shadow-[0_18px_40px_rgba(0,0,0,0.18)]",
      },
    ],
  },
  {
    badge: "HON.",
    title: "Honorary Doctorate Award (Honoris Causa)",
    body: "Conferred by Integrated Global University in recognition of his commitment and contributions to society.",
    images: [
      {
        src: "/images/recognition/honorary-doctorate.webp",
        alt: "ICFAI University doctorate certificate",
        width: 211,
        height: 281,
        className: "h-auto w-[280px] shadow-[0_18px_40px_rgba(0,0,0,0.18)]",
      },
    ],
  },
  {
    badge: "2026",
    title: "Bharat Ratna Atal Bihari Vajpayee Leadership Award 2026 – Memento & Certificate of Appreciation",
    body: "Presented by Deendayal Upadhyaya Foundation in recognition of outstanding achievements, exceptional service and professional dedication.",
    images: [
      {
        src: "/images/recognition/atal-bihari-vajpayee-award.webp",
        alt: "Dr. Souvagya Mohapatra at the Atal Bihari Vajpayee Leadership Award & Honorary Doctorate Ceremony",
        width: 720,
        height: 1280,
        className: "h-[320px] w-auto object-contain shadow-[0_20px_44px_rgba(0,0,0,0.18)]",
      },
      {
        src: "/images/recognition/bharat-ratna.webp",
        alt: "Honorary doctorate certificate",
        width: 1086,
        height: 1448,
        className: "h-[320px] w-auto object-contain shadow-[0_20px_44px_rgba(0,0,0,0.18)]",
      },
    ],
  },
  {
    badge: "2019",
    title: "Excellence in Tourism & Hospitality",
    body: "Honorary Diploma presented at the 39th World Congress of Poets.",
    images: [
      {
        src: "/images/recognition-cert-poets.webp",
        alt: "39th World Congress of Poets honorary diploma",
        width: 215,
        height: 300,
        className: "h-auto w-[250px] shadow-[0_20px_44px_rgba(0,0,0,0.18)]",
      },
    ],
  },
  {
    badge: "HON.",
    title: "Hotelier India Power List",
    body: "Recognized among influential professionals in the hospitality industry.",
    images: [
      {
        src: "/images/recognition-cert-hotelier.webp",
        alt: "Hotelier India certificate of appreciation, 2018",
        width: 270,
        height: 193,
        className: "h-auto w-[420px] shadow-[0_20px_44px_rgba(0,0,0,0.18)]",
      },
    ],
  },
] as const;

export function RecognitionAchievementsList() {
  const [hoveredAchievement, setHoveredAchievement] = useState<number | null>(
    null,
  );

  return (
    <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-12">
      <ul
        className="flex flex-col"
        onMouseLeave={() => setHoveredAchievement(null)}
      >
        {ACHIEVEMENTS.map((item, index) => {
          const isActive = hoveredAchievement === index;
          return (
            <li
              key={item.title}
              data-achieve-rise
              onMouseEnter={() => setHoveredAchievement(index)}
              onFocus={() => setHoveredAchievement(index)}
              onBlur={() => setHoveredAchievement(null)}
              tabIndex={0}
              className={`flex cursor-pointer gap-4 rounded-xl border-t border-[#d0d0d0] px-3 py-4 transition-colors duration-200 focus:outline-none sm:gap-6 sm:px-4 sm:py-6 ${index === 0 ? "border-t-0" : ""
                } ${isActive ? "bg-white/65" : "hover:bg-white/50"}`}
            >
              <LaurelBadge label={item.badge} />
              <div className="pt-0.5">
                <h3
                  data-gsap-reveal
                  className={`text-[17px] font-semibold transition-colors duration-200 sm:text-xl ${isActive ? "text-[#cc5500]" : "text-[#111]"
                    }`}
                >
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[14px] leading-relaxed text-[#777] sm:mt-2 sm:text-[15px]">
                  {item.body}
                </p>
              </div>
            </li>
          );
        })}
        <li data-achieve-rise className="px-3 pt-4 sm:px-4 sm:pt-8">
          <p
            className="font-[family-name:var(--font-fasthand)] text-2xl sm:text-3xl"
            style={{ color: accent }}
          >
            every milestone has a story.
          </p>
          <Image
            src="/images/background-image/recognition/04-Recognition-Diploma-Laurel.webp"
            alt=""
            width={2172}
            height={724}
            className="pointer-events-none mx-auto mt-3 h-auto w-full max-w-[340px] object-contain mix-blend-multiply select-none sm:hidden"
            sizes="340px"
            aria-hidden
          />
        </li>
      </ul>

      <div
        data-achieve-rise
        className="pointer-events-none relative mx-auto hidden h-full min-h-[420px] w-full max-w-[440px] items-center justify-center self-center sm:flex"
      >
        {/* Always-visible enlarged laurel illustration behind hover certificates */}
        <Image
          src="/images/background-image/recognition/04-Recognition-Diploma-Laurel.webp"
          alt=""
          width={2172}
          height={724}
          className={`pointer-events-none absolute top-1/2 left-1/2 z-0 h-auto w-[135%] max-w-[620px] -translate-x-1/2 -translate-y-1/2 object-contain mix-blend-multiply transition-opacity duration-300 select-none ${hoveredAchievement !== null ? "opacity-35" : "opacity-100"
            }`}
          sizes="620px"
          aria-hidden
        />

        <AnimatePresence mode="wait">
          {hoveredAchievement !== null ? (
            <motion.div
              key={hoveredAchievement}
              initial={{ opacity: 0, y: 18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 flex items-center justify-center gap-4"
            >
              {ACHIEVEMENTS[hoveredAchievement].images.map((img) => (
                <Image
                  key={img.src}
                  src={img.src}
                  alt={img.alt}
                  width={img.width}
                  height={img.height}
                  className={img.className}
                />
              ))}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
