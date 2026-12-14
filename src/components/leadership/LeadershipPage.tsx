import Image from "next/image";
import { Navbar } from "@/components/home/Navbar";
import {
  LeadershipCountriesBeatContent,
  LeadershipCountriesGlow,
  LeadershipHospitalitySection,
  LeadershipOdishaBeatContent,
  LeadershipVisionBeatContent,
} from "@/components/leadership/LeadershipHospitalitySection";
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

const focusAreas = [
  {
    num: "01",
    title: "Industry Representation",
    body: "Engagement with professional hospitality bodies, including FHRAI and HRAEI.",
  },
  {
    num: "02",
    title: "Tourism Development",
    body: "Advocacy for destination promotion, investment and long-term tourism opportunity.",
  },
  {
    num: "03",
    title: "Hospitality Education",
    body: "Professional involvement with institutions and initiatives supporting future hospitality talent.",
    emphasized: true,
  },
  {
    num: "04",
    title: "Collaboration Partnerships",
    body: "Connecting business development with new hotels, resorts and destinations.",
  },
];

const storyPolaroids = [
  {
    src: "/images/leadership-polaroid-dinner.png",
    alt: "Dinner with colleagues at a resort",
    width: 542,
    height: 537,
  },
  {
    src: "/images/leadership-polaroid-zen.png",
    alt: "Team beside the ZEN sign at a resort",
    width: 572,
    height: 490,
  },
  {
    src: "/images/leadership-polaroid-garden.png",
    alt: "Dr. Mohapatra in a resort garden",
    width: 571,
    height: 550,
  },
];

function FocusAreaRow({
  num,
  title,
  body,
  emphasized = false,
}: {
  num: string;
  title: string;
  body: string;
  emphasized?: boolean;
}) {
  return (
    <li
      className={`grid gap-3 border-b border-[#e4e4e4] px-2 py-7 sm:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,20rem)] sm:items-center sm:gap-6 sm:px-4 lg:px-2 ${
        emphasized ? "bg-[#f3f3f3]" : "bg-transparent"
      }`}
    >
      <p
        className="text-[14px] leading-none font-extrabold"
        style={{ color: accent }}
      >
        {num}/
      </p>
      <h3 className="text-[32px] leading-none font-bold tracking-tight text-[#111]">
        {title}
      </h3>
      <p className="text-[16px] leading-[1.55] text-[#6a6a6a]">{body}</p>
    </li>
  );
}

function BokehWash() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[#cc5503]" />
      {[12, 28, 44, 60, 76].map((left, i) => (
        <span
          key={left}
          className="absolute rounded-full bg-white/15 blur-3xl"
          style={{
            width: 120 + i * 40,
            height: 120 + i * 40,
            left: `${left}%`,
            top: `${8 + i * 14}%`,
          }}
        />
      ))}
    </div>
  );
}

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
        <section className="relative overflow-hidden px-6 pt-16 pb-10 text-center text-white lg:px-10 lg:pt-28 lg:pb-12">
          <BokehWash />
          <div className="relative z-10 mx-auto max-w-4xl">
            <h2 className="text-[58px] leading-[1.05] font-bold tracking-tight">
              A stronger industry creates opportunities far beyond hotels.
            </h2>
          </div>
          <StoryPolaroidStrip />

          <div className="relative z-10 mx-auto mt-20 max-w-5xl text-center lg:mt-24">
            <p className="font-[family-name:var(--font-fasthand)] text-[40px] text-white">
              beyond the business
            </p>
            <h2 className="mx-auto mt-6 max-w-3xl text-[64px] leading-[1.02] font-bold tracking-tight">
              The future of hospitality is a collective effort.
            </h2>
            <div className="relative mx-auto mt-16 w-[min(100%,844px)]">
              <Image
                src="/images/leadership-jury.png"
                alt="Hotelier India Awards 2024 Grand Jury Meet"
                width={844}
                height={563}
                className="h-auto w-full"
                sizes="844px"
              />
              <p className="pointer-events-none absolute bottom-[7%] -left-[2%] font-[family-name:var(--font-fasthand)] text-[40px] leading-none text-white">
                beyond the business
              </p>
            </div>
          </div>
        </section>

        {/* Beyond hotel doors */}
        <section className="bg-white px-6 pt-8 pb-16 lg:px-10 lg:pt-10 lg:pb-24">
          <div className="mx-auto max-w-6xl">
            <p
              className="text-right font-[family-name:var(--font-fasthand)] text-[40px]"
              style={{ color: accent }}
            >
              looking beyond the hotel doors
            </p>
            <ul className="mt-12 border-t border-[#e4e4e4]">
              {focusAreas.map((item) => (
                <FocusAreaRow key={item.num} {...item} />
              ))}
            </ul>
          </div>
        </section>

        <JourneyClosingSection />
      </main>

      <SiteFooter />
    </div>
  );
}

function StoryPolaroidStrip() {
  return (
    <div className="relative z-10 mt-12 flex items-center justify-center lg:mt-16">
      {storyPolaroids.map((item, index) => (
        <Image
          key={item.src}
          src={item.src}
          alt={item.alt}
          width={item.width}
          height={item.height}
          className={`relative object-contain max-[767px]:!h-auto max-[767px]:!w-[46vw] ${index === 1 ? "z-20 max-[767px]:!-ml-[16vw] lg:-ml-48" : ""} ${index === 2 ? "max-[767px]:!-ml-[16vw] lg:-ml-48" : ""}`}
          style={{ width: "468.32px", height: "383.87px" }}
          sizes="468px"
        />
      ))}
    </div>
  );
}