import Image from "next/image";
import { Navbar } from "@/components/home/Navbar";
import {
  LeadershipCountriesBeatContent,
  LeadershipCountriesGlow,
  LeadershipHospitalitySection,
  LeadershipOdishaBeatContent,
  LeadershipVisionBeatContent,
} from "@/components/leadership/LeadershipHospitalitySection";
import { LeadershipImpactInkSection } from "@/components/leadership/LeadershipImpactInkSection";
import { LeadershipIntroSection } from "@/components/leadership/LeadershipIntroSection";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { ExpandingHeroPhoto } from "@/components/shared/ExpandingHeroPhoto";
import { JourneyClosingSection } from "@/components/shared/JourneyClosingSection";
import { MeltyText } from "@/components/shared/MeltyText";
import { SiteFooter } from "@/components/shared/SiteFooter";

const accent = "#cc5500";

const regions = [
  { name: "India", image: "/images/leadership-india.png", width: 324, height: 266 },
  { name: "Nepal", image: "/images/leadership-nepal-art.png", width: 337, height: 266 },
  { name: "Bhutan", image: "/images/leadership-bhutan-art.png", width: 331, height: 266 },
  { name: "Sri Lanka", image: "/images/leadership-sri-lanka-art.png", width: 331, height: 266 },
];

export function LeadershipPage() {
  return (
    <div className="overflow-x-clip text-[#222]">
      <Navbar backgroundClassName="bg-[#ebebeb]" />

      <main>
        {/* Hero */}
        <section className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#ebebeb] px-6 pt-6 pb-8 sm:pt-8 sm:pb-10 lg:px-10 lg:pt-8 lg:pb-10">
          <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center text-center">
            <p
              className="pointer-events-none mt-4 mb-3 -rotate-[6deg] font-[family-name:var(--font-fasthand)] text-[clamp(2.25rem,4vw,3.5rem)] leading-none text-[#a3a3a3] opacity-60 sm:mt-6 sm:mb-5"
              aria-hidden
            >
              <CalligraphySignature
                text="Leadership & Impact"
                align="center"
                trigger="mount"
                delay={0.15}
              />
            </p>
            <MeltyText
              as="h1"
              className="text-center font-[family-name:var(--font-inter)] text-[clamp(1.75rem,5.5vw,77px)] font-semibold tracking-[-0.023em] text-[#111]"
              lineClassName="leading-[0.96] whitespace-nowrap"
              initialScaleX={1}
              initialScaleY={1.12}
              text={[
                "Hospitality knows",
                [
                  "no ",
                  { text: "borders", style: { color: accent } },
                  ". Neither",
                ],
                "does opportunity.",
              ]}
            />
          </div>
        </section>

        <ExpandingHeroPhoto
          src="/images/hero-main.png"
          alt="Dr. Souvagya Mohapatra"
          frameClassName="relative aspect-[717/877] w-[min(86vw,calc(70svh*0.817),480px)] origin-center overflow-hidden will-change-transform motion-reduce:w-[min(86vw,calc(60svh*0.817),420px)]"
          imageClassName="object-contain object-top"
          topBiasRatio={0.36}
          refreshPriority={2}
        />

        <LeadershipIntroSection />

        <LeadershipHospitalitySection regions={regions} />

        {/* Reduced-motion fallback for Four Countries, Vision & Odisha */}
        <section className="relative hidden overflow-hidden bg-[#e8e8e8] px-6 py-16 text-center lg:px-10 lg:py-24 motion-reduce:block">
          <LeadershipCountriesGlow />
          <div className="relative space-y-16">
            <LeadershipCountriesBeatContent regions={regions} />
            <LeadershipVisionBeatContent />
          </div>
        </section>

        <section className="hidden bg-white px-6 py-16 lg:px-10 lg:py-24 motion-reduce:block">
          <LeadershipOdishaBeatContent />
        </section>

        {/* Odisha continuation */}
        <section className="bg-white px-6 pt-0 pb-16 lg:px-10 lg:pt-2 lg:pb-24 motion-reduce:py-16 lg:motion-reduce:py-24">
          <div className="mx-auto grid max-w-[1160px] items-center gap-10 lg:grid-cols-2 lg:gap-16">
            <figure className="relative justify-self-center lg:justify-self-start">
              <Image
                src="/images/leadership-chariot.png"
                alt="Festival chariots in Odisha"
                width={686}
                height={594}
                className="max-w-full object-contain max-[767px]:!h-auto max-[767px]:!w-full"
                style={{ width: "545.61px", height: "447.22px" }}
                sizes="546px"
              />
              <figcaption
                className="mt-2 text-center font-[family-name:var(--font-fasthand)] text-[32px] sm:text-[36px] lg:pointer-events-none lg:absolute lg:top-full lg:inset-x-0 lg:mt-3"
                style={{ color: accent }}
              >
                A global perspective. Local roots.
              </figcaption>
            </figure>
            <div className="max-w-[42rem]">
              <h2 className="font-[family-name:var(--font-poppins)] text-[clamp(1.45rem,3vw,46px)] leading-[1.08] font-semibold tracking-tight text-[#111]">
                <span className="block sm:whitespace-nowrap">
                  Every <span style={{ color: accent }}>destination</span> has
                </span>
                <span className="block sm:whitespace-nowrap">
                  a story worth sharing.
                </span>
              </h2>
              <p className="mt-5 max-w-[32rem] text-[15px] leading-[1.65] text-[#6a6a6a] sm:text-[16px]">
                Dr. Mohapatra has advocated for hospitality investment and development
                that could bring greater recognition to the state while supporting its
                economic growth.
              </p>
            </div>
          </div>
        </section>

        {/* Industry impact */}
        <LeadershipImpactInkSection />

        <JourneyClosingSection variant="about" />
      </main>

      <SiteFooter />
    </div>
  );
}