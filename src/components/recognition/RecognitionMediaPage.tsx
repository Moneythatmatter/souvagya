import Image from "next/image";
import { LaurelBadge } from "@/components/home/LaurelBadge";
import { Navbar } from "@/components/home/Navbar";
import { MediaStoriesGrid } from "@/components/recognition/MediaStoriesGrid";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { JourneyClosingSection } from "@/components/shared/JourneyClosingSection";
import { SiteFooter } from "@/components/shared/SiteFooter";

const accent = "#cc5500";
const paperBg = "bg-[#ebebeb]";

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

const doctoratePolaroids = [
  {
    src: "/images/recognition-podium.png",
    alt: "Doctoral ceremony at ICFAI University",
    width: 541,
    height: 537,
  },
  {
    src: "/images/recognition-certificate.png",
    alt: "Receiving the doctoral certificate",
    width: 572,
    height: 490,
  },
  {
    src: "/images/recognition-gown.png",
    alt: "Dr. Souvagya Mohapatra in academic regalia",
    width: 573,
    height: 550,
  },
];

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

export function RecognitionMediaPage() {
  return (
    <div className="overflow-x-hidden text-[#222]">
      <Navbar />

      <main>
        {/* Hero */}
        <section className="bg-[#f2f2f2] px-6 py-12 lg:px-10 lg:py-16">
          <div className="mx-auto grid max-w-[1360px] items-start gap-10 lg:grid-cols-[minmax(0,1fr)_571px] lg:gap-8">
            <div className="pt-6">
              <div className="relative mt-10">
                <p
                  className="pointer-events-none absolute -top-12 left-0 font-[family-name:var(--font-fasthand)] text-[72px] leading-none text-[#dedede] opacity-35 mt-10"
                  aria-hidden
                >
                  <CalligraphySignature
                    text="moments"
                    trigger="mount"
                    delay={0.15}
                  />
                </p>
                <h1 className="relative text-[80px] leading-[0.98] font-bold tracking-tight text-[#111] pt-20">
                  <span className="block">
                    Some <span style={{ color: accent }}>moments</span>
                  </span>
                  <span className="block">become part of</span>
                  <span className="block">the story forever.</span>
                </h1>
              </div>
              <p className="mt-8 max-w-[36rem] text-[24px] leading-[1.4] text-[#1a1a1a]">
                A collection of recognitions, professional milestones, and conversations
                from a career spanning more than three decades.
              </p>
            </div>
            <Image
              src="/images/recognition-hero.png"
              alt="Dr. Souvagya Mohapatra receiving an award on stage"
              width={571}
              height={738}
              priority
              className="h-auto w-[min(100%,571px)] justify-self-end"
              sizes="571px"
            />
          </div>
        </section>

        {/* Journey of moments */}
        <section className="bg-white px-6 py-16 text-center lg:px-10 lg:py-24">
          <p
            className="font-[family-name:var(--font-fasthand)] text-2xl sm:text-3xl"
            style={{ color: accent }}
          >
            a journey of moments
          </p>
          <h2 className="mx-auto mt-8 max-w-[68rem] text-[64px] leading-[1.05] font-bold tracking-tight text-[#111]">
            Some moments mark what we&apos;ve achieved. Others remind us{" "}
            <span style={{ color: accent }}>why the journey matters.</span>
          </h2>
          <p className="text-copy mx-auto mt-8 max-w-2xl text-[#666]">
            From an important academic distinction to industry recognition and
            conversations about hospitality&apos;s future, these are some of the
            moments along the way.
          </p>
        </section>

        {/* Doctoral moment */}
        <section className="relative overflow-hidden px-6 py-16 text-center text-white lg:px-10 lg:py-24">
          <BokehWash />
          <div className="relative z-10 mx-auto max-w-4xl">
            <p className="inline-block -rotate-6 font-[family-name:var(--font-fasthand)] text-[67px] leading-none text-white">
              the moment
            </p>
            <h2 className="mt-6 text-[58px] leading-[1.05] font-bold tracking-tight">
              <span className="block">A lifetime in hospitality.</span>
              <span className="block">A doctoral recognition.</span>
            </h2>
          </div>

          <div className="relative z-10 mt-12 flex items-center justify-center">
            {doctoratePolaroids.map((item, index) => (
              <Image
                key={item.src}
                src={item.src}
                alt={item.alt}
                width={item.width}
                height={item.height}
                className={`relative object-contain max-[767px]:!h-auto max-[767px]:!w-[46vw] ${index === 1 ? "z-20 max-[767px]:!-ml-[16vw] lg:-ml-36" : ""} ${index === 2 ? "max-[767px]:!-ml-[16vw] lg:-ml-36" : ""}`}
                style={{ width: "468.32px", height: "383.87px" }}
                sizes="468px"
              />
            ))}
          </div>

          <div className="relative z-10 mx-auto max-w-4xl">
            <p className="mt-16 text-[22px] font-bold tracking-[0.04em] uppercase">
              2025 / ICFAI University, Gangtok
            </p>
            <p className="mx-auto mt-4 max-w-[40rem] text-[24px] leading-[1.35] font-bold">
              In November 2025, Dr. Souvagya Mohapatra was conferred a Doctorate in
              Philosophy (Ph.D.) in Hospitality and Tourism.
            </p>
            <p className="mx-auto mt-28 max-w-[38rem] text-[20px] leading-[1.55] font-normal text-white/95">
              The recognition acknowledges his longstanding contributions to the
              hospitality industry and reflects a professional journey shaped by
              leadership, learning, and service.
            </p>
          </div>
          <div className="relative z-10 mx-auto mt-28 max-w-[1100px] text-center">
            <p className="text-[56px] leading-none font-bold max-[767px]:!text-[2.5rem]">2025</p>
            <h2 className="mt-4 text-[50px] leading-[1.1] font-bold">
              <span className="block lg:whitespace-nowrap">Doctorate in Philosophy in Hospitality</span>
              <span className="block">and Tourism</span>
            </h2>
            <Image
              src="/images/recognition-portrait.jpg"
              alt="Dr. Souvagya Mohapatra"
              width={622}
              height={933}
              className="mx-auto mt-12 h-auto w-[min(100%,622px)]"
              sizes="622px"
            />
          </div>
        </section>

        {/* Achievements */}
        <section className={`${paperBg} px-6 py-16 lg:px-10 lg:py-24`}>
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:gap-16">
            <ul className="flex flex-col">
              {achievements.map((item, index) => (
                <li
                  key={item.title}
                  className={`flex gap-5 border-t border-[#d0d0d0] py-8 sm:gap-6 ${
                    index === 0 ? "border-t-0 pt-0" : ""
                  }`}
                >
                  <LaurelBadge label={item.badge} />
                  <div className="pt-1">
                    <h3 className="text-lg font-semibold text-[#111] sm:text-xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-[#777]">
                      {item.body}
                    </p>
                  </div>
                </li>
              ))}
              <li className="pt-10">
                <p
                  className="font-[family-name:var(--font-fasthand)] text-2xl"
                  style={{ color: accent }}
                >
                  every milestone has a story.
                </p>
              </li>
            </ul>

            <div className="relative mx-auto h-[640px] w-full max-w-[400px]">
              <Image
                src="/images/recognition-cert-doctorate.png"
                alt="ICFAI University doctorate certificate"
                width={211}
                height={281}
                className="absolute top-2 left-6 h-auto w-[176px] shadow-[0_12px_28px_rgba(0,0,0,0.14)]"
              />
              <Image
                src="/images/recognition-cert-lifetime.png"
                alt="ICFAI lifetime achievement award"
                width={148}
                height={276}
                className="absolute top-0 left-[188px] z-10 h-auto w-[138px] rotate-[2deg] shadow-[0_12px_28px_rgba(0,0,0,0.16)]"
              />
              <Image
                src="/images/recognition-cert-poets.png"
                alt="39th World Congress of Poets honorary diploma"
                width={215}
                height={300}
                className="absolute top-[214px] left-1/2 z-20 h-auto w-[188px] -translate-x-1/2 shadow-[0_14px_30px_rgba(0,0,0,0.14)]"
              />
              <Image
                src="/images/recognition-cert-hotelier.png"
                alt="Hotelier India certificate of appreciation, 2018"
                width={270}
                height={193}
                className="absolute bottom-0 left-1/2 z-30 h-auto w-[292px] -translate-x-1/2 shadow-[0_16px_34px_rgba(0,0,0,0.16)]"
              />
            </div>
          </div>
        </section>

        {/* Media */}
        <section className="bg-white px-6 py-16 lg:px-10 lg:py-24">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-[#111] sm:text-3xl">
            In conversation with the industry.
          </h2>
          <div className="mt-10">
            <MediaStoriesGrid />
          </div>
        </section>

        <JourneyClosingSection />
      </main>

      <SiteFooter />
    </div>
  );
}