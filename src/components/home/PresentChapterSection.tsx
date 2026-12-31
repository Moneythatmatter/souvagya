import { MeltyText } from "@/components/shared/MeltyText";
import { RecognitionAchievementsList } from "@/components/shared/RecognitionAchievementsList";
import { CountryRow } from "./CountryRow";

const accent = "#cc5500";

const regions = [
  { name: "India", image: "/images/leadership-india.webp", width: 324, height: 266 },
  { name: "Nepal", image: "/images/leadership-nepal-art.webp", width: 337, height: 266 },
  { name: "Bhutan", image: "/images/leadership-bhutan-art.webp", width: 331, height: 266 },
  { name: "Sri Lanka", image: "/images/leadership-sri-lanka-art.webp", width: 331, height: 266 },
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

      <div className="relative overflow-x-clip border-t border-[#e5e5e5] bg-[#ebebeb] px-6 py-16 lg:px-10 lg:py-24">
        <RecognitionAchievementsList />
      </div>
    </section>
  );
}