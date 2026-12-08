import Image from "next/image";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
<<<<<<< Updated upstream
import { MeltyText } from "@/components/shared/MeltyText";
=======
import { CountryRow } from "./CountryRow";
>>>>>>> Stashed changes
import { LaurelBadge } from "./LaurelBadge";
import { RiseSequence } from "./RiseSequence";

const accent = "#cc5500";

const regions = [
  { name: "India", image: "/images/leadership-india.png", width: 324, height: 266 },
  { name: "Nepal", image: "/images/leadership-nepal-art.png", width: 337, height: 266 },
  { name: "Bhutan", image: "/images/leadership-bhutan-art.png", width: 331, height: 266 },
  { name: "Sri Lanka", image: "/images/leadership-sri-lanka-art.png", width: 331, height: 266 },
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
            "url('/images/background-image/country-background.png')",
        }}
      >
        <div className="relative z-10 mx-auto max-w-[1400px] px-6 pt-14 pb-16 lg:px-10 lg:pt-20 lg:pb-24">
          <p
            className="pointer-events-none absolute top-10 left-6 max-w-[11rem] font-[family-name:var(--font-fasthand)] text-[clamp(2.5rem,8vw,3.75rem)] leading-[0.95] text-[#c8c8c8] opacity-35 lg:left-10 lg:max-w-md lg:text-[3.25rem]"
            aria-hidden
          >
            <span className="block lg:hidden">
              <CalligraphySignature text="the present" lineHeight={0.95} />
              <CalligraphySignature
                text="chapter"
                lineHeight={0.95}
                delay={0.45}
              />
            </span>
            <span className="hidden lg:block">
              <CalligraphySignature
                text="the present chapter"
                lineHeight={0.95}
              />
            </span>
          </p>
          <p
            className="pointer-events-none absolute top-24 right-6 text-right font-[family-name:var(--font-fasthand)] text-[clamp(2.5rem,8vw,3.75rem)] leading-[0.95] text-[#c8c8c8] opacity-35 lg:top-16 lg:right-10 lg:text-[3.25rem]"
            aria-hidden
          >
            <CalligraphySignature
              text="of atmosphere core"
              align="right"
              lineHeight={0.95}
              delay={0.35}
            />
          </p>

<<<<<<< Updated upstream
          <MeltyText
            text={[
              "Four countries One responsibility:",
              "shaping what comes next.",
            ]}
            className="relative z-10 mx-auto mt-20 text-center text-[58px] leading-[1.05] font-semibold tracking-tight text-[#111] lg:mt-24"
          />
=======
          <h2 className="relative z-10 mx-auto mt-20 text-center text-[58px] leading-[1.05] font-semibold tracking-tight text-[#111] lg:mt-24">
            <span className="block">Four countries One responsibility:</span>
            <span className="block">shaping what comes next.</span>
          </h2>
>>>>>>> Stashed changes

          <div className="relative z-10 mt-14 lg:mt-16">
            <RegionConnector />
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

        <RiseSequence className="relative mx-auto grid max-w-6xl gap-14 px-6 py-16 lg:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:items-stretch lg:gap-x-28 lg:px-10 lg:py-24">
          <div className="flex flex-col justify-between gap-14 lg:pr-4">
            <div data-rise>
              <p
                className="font-[family-name:var(--font-fasthand)] text-[clamp(4.25rem,9vw,5.75rem)] leading-none text-[#e6e6e6] opacity-35"
                aria-hidden
              >
                <CalligraphySignature text="milestones" />
              </p>
              <p className="mt-5 max-w-[15rem] text-[15px] leading-relaxed text-[#8d8d8d]">
                Milestones from a lifetime in hospitality and tourism.
              </p>
            </div>
<<<<<<< Updated upstream
            <MeltyText
              text="Achievements"
              className="mb-8 text-[clamp(2.45rem,4.2vw,3.45rem)] font-semibold leading-none tracking-[-0.02em] text-[#1a1a1a] lg:mb-28"
            />
=======
            <div data-rise>
              <h2 className="mb-8 text-[clamp(2.45rem,4.2vw,3.45rem)] font-semibold leading-none tracking-[-0.02em] text-[#1a1a1a] lg:mb-28">
                Achievements
              </h2>
            </div>
>>>>>>> Stashed changes
          </div>

          <ul className="flex flex-col justify-between gap-12 sm:gap-14">
            {achievements.map((item) => (
              <li data-rise key={item.title} className="flex items-center gap-5 sm:gap-7">
                <LaurelBadge label={item.badge} />
                <div>
                  <h3 className="text-[1.15rem] font-bold leading-snug text-[#1a1a1a] sm:text-[1.35rem]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 max-w-md text-[15px] leading-relaxed text-[#8a8a8a]">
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