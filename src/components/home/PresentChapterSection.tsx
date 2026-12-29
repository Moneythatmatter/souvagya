import Image from "next/image";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { MeltyText } from "@/components/shared/MeltyText";
import { CountryRow } from "./CountryRow";
import { LaurelBadge } from "./LaurelBadge";
import { RiseSequence } from "./RiseSequence";

const accent = "#cc5500";

const regions = [
  { name: "India", image: "/images/leadership-india.webp", width: 324, height: 266 },
  { name: "Nepal", image: "/images/leadership-nepal-art.webp", width: 337, height: 266 },
  { name: "Bhutan", image: "/images/leadership-bhutan-art.webp", width: 331, height: 266 },
  { name: "Sri Lanka", image: "/images/leadership-sri-lanka-art.webp", width: 331, height: 266 },
];

const achievements = [
  {
    badge: "HON.",
    title: "Honorary Doctorate",
    body: "ICFAI University, Sikkim. Recognising contributions to hospitality and tourism.",
  },
  {
    badge: "2019",
    title: "Excellence in Tourism & Hospitality",
    body: "Honorary Diploma presented at the 39th World Congress of Poets.",
  },
  {
    badge: "HON.",
    title: "Hotelier India Power List",
    body: "Recognized among influential professionals in the hospitality industry.",
  },
];

function RegionConnector() {
  return (
    <svg
      className="pointer-events-none absolute top-[18%] right-0 left-0 z-0 hidden h-[62%] w-full lg:block"
      viewBox="0 0 1000 160"
      preserveAspectRatio="none"
      fill="none"
      aria-hidden
    >
      <path
        d="M -20 92 C 40 108, 90 70, 150 78 S 250 118, 340 72 S 470 40, 560 86 S 700 130, 820 78 S 940 48, 1040 90"
        stroke={accent}
        strokeWidth="2.25"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

export function PresentChapterSection() {
  return (
    <section
      id="present-chapter"
      className="border-t border-[#e5e5e5] bg-[#ededed] text-[#222]"
    >
      <div
        className="relative overflow-hidden bg-[#ededed] bg-cover bg-[position:center_78%] bg-no-repeat"
        style={{
          backgroundImage:
            "url('/images/background-image/country-background.webp')",
        }}
      >
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 pt-12 pb-16 lg:px-10 lg:pt-20 lg:pb-24">
          <MeltyText
            text={[
              "Four countries One responsibility:",
              "shaping what comes next.",
            ]}
            className="relative z-10 mx-auto mt-2 text-center text-[58px] leading-[1.05] font-medium tracking-tight text-[#111] lg:mt-4"
          />

          <div className="relative z-10 mt-10 lg:mt-16">

            <CountryRow regions={regions} />
          </div>
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-[#ececec] bg-[#f4f4f4]">
        <div
          className="pointer-events-none absolute -left-20 top-6 size-72 rounded-full bg-white/90 blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute top-36 left-16 size-56 rounded-full bg-white blur-3xl"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute bottom-8 -left-8 size-48 rounded-full bg-white/80 blur-3xl"
          aria-hidden
        />
        <Image
          src="/images/background-image/15-Recognition-Hotel-and-Laurel.webp"
          alt=""
          width={1122}
          height={1402}
          className="pointer-events-none absolute right-0 bottom-0 z-0 hidden w-[clamp(180px,24vw,340px)] opacity-100 mix-blend-multiply select-none lg:block"
          sizes="(max-width: 1024px) 0px, 340px"
          aria-hidden
        />

        <RiseSequence className="relative z-10 mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-stretch lg:gap-x-28 lg:gap-y-14 lg:px-10 lg:py-24">
          <div className="flex flex-col items-center justify-between gap-8 text-center lg:items-start lg:gap-14 lg:pr-4 lg:text-left">
            <div data-rise className="w-full">
              <Image
                src="/images/background-image/16-Recognition-Honorary-Doctorate.webp"
                alt=""
                width={1448}
                height={1086}
                className="pointer-events-none mx-auto h-auto w-[135px] opacity-100 mix-blend-multiply select-none sm:w-[240px] lg:mx-0"
                sizes="155px"
                aria-hidden
              />
              <p
                className="font-[family-name:var(--font-fasthand)] text-[clamp(4.25rem,9vw,5.75rem)] leading-none text-[#e6e6e6] opacity-35"
                aria-hidden
              >
                <CalligraphySignature
                  text="milestones"
                  className="mx-auto lg:mx-0"
                />
              </p>
              <p className="hidden md:block mx-auto mt-3 max-w-[22rem] text-[15px] leading-relaxed text-[#8d8d8d] lg:mx-0 lg:mt-5 lg:max-w-[15rem]">
                Milestones from a lifetime in hospitality and tourism.
              </p>
            </div>
            <div data-rise className="w-full">
              <MeltyText
                text="Achievements"
                className="mb-2 text-center text-[3rem]! md:text-[clamp(2.45rem,4.2vw,3.45rem)] font-semibold leading-none tracking-[-0.02em] text-[#1a1a1a] lg:mb-28 lg:text-left"
              />
            </div>
          </div>

          <ul className="flex flex-col justify-center gap-12 sm:gap-14">
            {achievements.map((item) => (
              <li
                data-rise
                key={item.title}
                className="flex flex-col items-center gap-2.5 text-center sm:gap-4 lg:flex-row lg:items-center lg:gap-7 lg:text-left"
              >
                <LaurelBadge label={item.badge} />
                <div>
                  <h3 className="text-[1.15rem] font-semibold! leading-snug text-[#1a1a1a] sm:text-[1.35rem]">
                    {item.title}
                  </h3>
                  <p className="mx-auto mt-1.5 max-w-[22rem] text-[15px] leading-relaxed text-[#8a8a8a] lg:mx-0 lg:max-w-md">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </RiseSequence>
      </div>
    </section>
  );
}