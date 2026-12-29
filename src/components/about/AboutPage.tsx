import Image from "next/image";
import { AboutBoardroomSection } from "@/components/about/AboutBoardroomSection";
import { AboutCountriesSection } from "@/components/about/AboutCountriesSection";
import {
  AboutCloseSignature,
  AboutCloseUnderline,
  AboutGrayToWhiteTransition,
} from "@/components/about/AboutGrayToWhiteTransition";
import { AboutGroundUpSection } from "@/components/about/AboutGroundUpSection";
import { AboutPhilosophySection } from "@/components/about/AboutPhilosophySection";
import { ThirtyYearsSection } from "@/components/about/ThirtyYearsSection";
import { Navbar } from "@/components/home/Navbar";
import { ArrowLinkCTA } from "@/components/shared/ArrowLinkCTA";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { MeltyText } from "@/components/shared/MeltyText";
import { SiteFooter } from "@/components/shared/SiteFooter";

const accent = "#cc5500";
const linkedInUrl = "https://www.linkedin.com/in/iamsouvagyamohapatra";

const regions = [
  { name: "India", image: "/images/leadership-india.webp", width: 324, height: 266 },
  { name: "Nepal", image: "/images/leadership-nepal-art.webp", width: 337, height: 266 },
  { name: "Bhutan", image: "/images/leadership-bhutan-art.webp", width: 331, height: 266 },
  { name: "Sri Lanka", image: "/images/leadership-sri-lanka-art.webp", width: 331, height: 266 },
];

export function AboutPage() {
  return (
    <div className="overflow-x-clip text-[#222]">
      <div className="relative overflow-x-clip bg-[radial-gradient(ellipse_60%_50%_at_75%_30%,rgba(255,253,249,0.92)_0%,transparent_70%),linear-gradient(180deg,#fcf9f4_0%,#faf5ee_58%,#f5ebe0_100%)]">
        {/* Subtle warm grain overlay */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.3]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(160,130,100,0.08) 0.75px, transparent 0.75px)",
            backgroundSize: "14px 14px",
          }}
          aria-hidden
        />

        <Navbar backgroundClassName="bg-transparent" />

        <section className="relative z-10 w-full bg-transparent px-6 pt-6 pb-4 sm:pt-8 lg:px-10 lg:pt-10 lg:pb-6">
          <div className="mx-auto grid w-full max-w-[1280px] items-center gap-10 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-12">
            {/* Left column: script eyebrow + serif heading + short accent rule */}
            <div className="flex flex-col items-start text-left">
              <div className="relative mb-5 inline-flex flex-col items-start origin-left -rotate-[5deg] sm:mb-6">
                <p
                  className="pointer-events-none font-[family-name:var(--font-fasthand)] text-[clamp(2.25rem,4vw,3.2rem)] leading-none text-[#6e645b]"
                  aria-hidden
                >
                  <span className="sr-only">My Story</span>
                  <CalligraphySignature
                    text="My story"
                    color="#6e645b"
                    align="left"
                    trigger="mount"
                    delay={0.12}
                  />
                </p>
                <svg
                  viewBox="0 0 180 16"
                  fill="none"
                  className="pointer-events-none -mt-0.5 h-3 w-[135px] sm:h-3.5 sm:w-[165px]"
                  aria-hidden
                >
                  <path
                    d="M4 13C52 4 118 3 176 9"
                    stroke={accent}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    strokeOpacity="0.9"
                  />
                </svg>
              </div>

              <MeltyText
                as="h1"
                className="text-left font-['Georgia','Times_New_Roman',Times,serif] text-[clamp(2.35rem,4.6vw,4.25rem)] font-normal tracking-[-0.025em] text-[#221f1c]"
                lineClassName="leading-[1.06]"
                initialScaleX={1}
                initialScaleY={1.1}
                text={[
                  "Behind the title",
                  "there is a story",
                  [{ text: "worth knowing.", style: { color: accent } }],
                ]}
              />

              <span
                className="hero-copy-rise mt-6 block h-[1.5px] w-24 rounded-full opacity-75 sm:mt-7"
                style={{ backgroundColor: accent }}
                aria-hidden
              />
            </div>

            {/* Right column: static framed award photo with offset orange backing card */}
            <div className="relative mx-auto w-full max-w-[660px] py-3 lg:mx-0 lg:max-w-none lg:justify-self-end">
              <div
                className="pointer-events-none absolute inset-2 -rotate-[2.4deg] rounded-[2px] bg-[#cc5500]/90 shadow-[0_14px_32px_rgba(204,85,0,0.18)] sm:inset-3"
                aria-hidden
              />
              <div className="relative z-10 rotate-[1.2deg] bg-white p-2 shadow-[0_20px_50px_rgba(80,55,35,0.16)] sm:p-2.5">
                <Image
                  src="/images/about/awardImage.webp"
                  alt="Souvagya Mohapatra at a FICCI event in Odisha"
                  width={6048}
                  height={4024}
                  priority
                  className="block h-auto w-full object-cover"
                  sizes="(max-width: 1024px) 92vw, 660px"
                />
              </div>
            </div>
          </div>

          {/* Odisha lion & Jagannath temple illustration along the bottom */}
          <div className="mx-auto mt-6 w-full max-w-[1280px] sm:mt-8 lg:mt-4">
            <Image
              src="/images/background-image/leadership/08-Odisha-Lion-and-Jagannath-Temple.webp"
              alt=""
              width={2167}
              height={726}
              priority
              className="pointer-events-none h-auto w-full object-contain object-bottom opacity-85 mix-blend-multiply select-none"
              sizes="(max-width: 1280px) 100vw, 1280px"
              aria-hidden
            />
          </div>
        </section>
      </div>

      <main>
        {/* Philosophy */}
        <AboutPhilosophySection />

        <AboutGroundUpSection accent={accent} regions={regions}>
          <ThirtyYearsSection />
        </AboutGroundUpSection>

        {/* Four countries */}
        <AboutCountriesSection regions={regions} />

        {/* Outside the boardroom */}
        <AboutBoardroomSection />

        <AboutGrayToWhiteTransition>
          {/* Recognition */}
          <section
            data-recognition-panel
            className="relative flex h-full w-full flex-col items-center justify-between overflow-hidden bg-transparent px-6 pt-10 pb-0 sm:pt-12 lg:px-10 lg:pt-16 motion-reduce:block motion-reduce:h-auto motion-reduce:bg-[#ececec] motion-reduce:pt-16 lg:motion-reduce:pt-24"
          >
            <div
              data-recognition-glow
              className="pointer-events-none absolute inset-0"
              aria-hidden
            >
              <div className="absolute top-8 left-10 size-56 rounded-full bg-white/70 blur-3xl" />
              <div className="absolute right-8 bottom-10 size-64 rounded-full bg-white/80 blur-3xl" />
            </div>
            <div className="relative z-10 mx-auto grid w-full max-w-9xl items-center gap-6 lg:my-auto lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
              <figure className="relative order-2 mx-auto mt-2 w-full max-w-[560px] lg:order-none lg:mt-0 lg:justify-self-start">
                <Image
                  src="/images/about-recognition.webp"
                  alt="Souvagya Mohapatra receiving a doctorate at ICFAI University, Gangtok"
                  width={656}
                  height={483}
                  className="mx-auto h-auto max-h-[34svh] w-[min(88vw,400px)] object-contain sm:max-h-[38svh] lg:max-h-[48svh] lg:w-full"
                  sizes="(max-width: 1024px) 90vw, 560px"
                />
                <figcaption className="mt-2 pl-2 font-[family-name:var(--font-fasthand)] text-[2rem] text-[#cc5500] sm:pl-8 sm:text-[2.25rem] lg:pointer-events-none lg:absolute lg:top-full lg:left-0 lg:mt-2 lg:text-[2.4rem]">
                  a moment to remember
                </figcaption>
              </figure>
              <div className="order-1 lg:order-none">
                <p className="text-[15px] font-medium text-[#222] lg:text-[18px]">
                  2025 / ICFAI University, Gangtok
                </p>
                <h2 className="mt-2 text-[clamp(1.75rem,4.5vw,58px)] font-normal leading-[1.05] tracking-tight text-[#111] lg:mt-4 lg:text-[58px]">
                  A recognition
                  of the journey.
                  Not the end of it.
                </h2>
                <p className="mt-3 text-[17px] font-semibold text-[#cc5500] lg:mt-6 lg:text-[22px]">
                  Doctorate in Philosophy in Hospitality and Tourism
                </p>
                <div className="mt-3 max-w-2xl space-y-4 text-[clamp(0.95rem,1.45vw,20px)] leading-relaxed text-[#6a6a6a] lg:mt-6">
                  <p>
                    Conferred in recognition of his longstanding contributions to
                    hospitality and tourism. A milestone that also reflects his commitment to continued
                    learning, mentoring and giving back to the industry.
                  </p>
                </div>
              </div>
            </div>
            <div className="relative z-0 mt-8 flex w-full justify-center sm:mt-10 lg:mt-14">
              <Image
                src="/images/new-background-images/07-Recognition-Facade-and-Laurels.webp"
                alt=""
                width={2172}
                height={724}
                className="pointer-events-none h-auto w-[min(98vw,1000px)] object-contain object-bottom mix-blend-multiply select-none"
                sizes="(max-width: 768px) 98vw, 1000px"
                aria-hidden
              />
            </div>
          </section>

          {/* Close */}
          <section
            data-close-panel
            className="absolute inset-0 z-10 flex flex-col items-center justify-start bg-transparent px-6 pt-10 pb-0 text-center opacity-0 sm:pt-12 lg:pt-12 motion-reduce:static motion-reduce:relative motion-reduce:flex motion-reduce:bg-[#fcfaf9] motion-reduce:pt-20 motion-reduce:opacity-100 lg:motion-reduce:pt-24"
          >
            <div data-close-item className="relative z-10 mb-4 sm:mb-5">
              <div data-close-keytag-float className="inline-block will-change-transform">
                <Image
                  src="/images/hotel-keycard.webp"
                  alt=""
                  width={120}
                  height={120}
                  className="mx-auto h-[4.75rem] w-auto -rotate-[8deg] object-contain sm:h-[5.5rem]"
                  aria-hidden
                />
              </div>
            </div>
            <div data-close-item className="relative z-10">
              {/* Mobile 3-line calligraphy so "through every new" stays on one single line */}
              <div className="sm:hidden">
                <p className="font-[family-name:var(--font-fasthand)] text-[clamp(2.35rem,11vw,3.4rem)] leading-[0.95] text-[#1a1a1a]">
                  <span className="sr-only">The story continues</span>
                  <AboutCloseSignature
                    text="The story continues"
                    align="center"
                    lineHeight={0.95}
                    delay={0.05}
                    stagger={0.035}
                    strokeDuration={0.36}
                  />
                </p>
                <p className="mt-1 font-[family-name:var(--font-fasthand)] text-[clamp(2.35rem,11vw,3.4rem)] leading-[0.95] text-[#1a1a1a]">
                  <span className="sr-only">through every new</span>
                  <AboutCloseSignature
                    text="through every new"
                    align="center"
                    lineHeight={0.95}
                    delay={0.55}
                    stagger={0.035}
                    strokeDuration={0.36}
                  />
                </p>
                <p className="mt-1 font-[family-name:var(--font-fasthand)] text-[clamp(2.35rem,11vw,3.4rem)] leading-[0.95] text-[#1a1a1a]">
                  <span className="sr-only">responsibility</span>
                  <AboutCloseSignature
                    text="responsibility"
                    align="center"
                    lineHeight={0.95}
                    delay={1.0}
                    stagger={0.035}
                    strokeDuration={0.36}
                  />
                </p>
              </div>

              {/* Desktop / tablet 2-line calligraphy */}
              <div className="hidden sm:block">
                <p className="font-[family-name:var(--font-fasthand)] text-[clamp(2.5rem,6vw,4.95rem)] leading-[0.92] text-[#1a1a1a]">
                  <span className="sr-only">The story continues through</span>
                  <AboutCloseSignature
                    text="The story continues through"
                    align="center"
                    lineHeight={0.92}
                    delay={0.05}
                    stagger={0.035}
                    strokeDuration={0.36}
                  />
                </p>
                <p className="font-[family-name:var(--font-fasthand)] text-[clamp(2.5rem,6vw,4.95rem)] leading-[0.92] text-[#1a1a1a]">
                  <span className="sr-only">every new responsibility</span>
                  <AboutCloseSignature
                    text="every new responsibility"
                    align="center"
                    lineHeight={0.92}
                    delay={0.75}
                    stagger={0.035}
                    strokeDuration={0.36}
                  />
                </p>
              </div>
            </div>
            <div
              data-close-item
              className="relative z-10 mx-auto mt-5 flex w-[15.5rem] justify-center sm:mt-6"
            >
              <ArrowLinkCTA
                href={linkedInUrl}
                label="Find Souvagya on LinkedIn"
                variant="accent"
                external
              />
            </div>
            <div
              data-close-item
              className="relative z-10 mt-5 inline-flex flex-col items-center -rotate-[3deg] sm:mt-6"
            >
              <p className="font-[family-name:var(--font-fasthand)] text-[clamp(1.85rem,6.5vw,3.35rem)] leading-none text-[#cc5500]">
                <span className="sr-only">the journey continues...</span>
                <AboutCloseSignature
                  text="the journey continues..."
                  align="center"
                  lineHeight={1}
                  delay={1.45}
                  stagger={0.032}
                  strokeDuration={0.34}
                />
              </p>
              <AboutCloseUnderline
                delay={2.15}
                className="mt-1.5 h-3.5 w-[min(64vw,210px)] sm:mt-2 sm:h-4 sm:w-[250px] lg:w-[290px]"
              />
            </div>
            <div
              data-close-item
              className="pointer-events-none relative z-0 mt-auto -mx-6 w-[calc(100%+3rem)] overflow-hidden select-none"
              aria-hidden
            >
              <Image
                src="/images/background-image/Footer-3.webp"
                alt=""
                width={1774}
                height={887}
                className="relative left-1/2 h-[36svh] w-[155%] max-w-none -translate-x-1/2 object-cover object-bottom opacity-100 [mask-image:linear-gradient(to_bottom,transparent_0%,#000_22%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_22%)] sm:left-0 sm:h-[42svh] sm:w-full sm:translate-x-0 lg:h-[46svh]"
                sizes="(max-width: 640px) 155vw, 100vw"
              />
            </div>
          </section>
        </AboutGrayToWhiteTransition>

        <SiteFooter
          mutedClassName="text-[#3d3a36]"
          className="border-t border-[#ece7e4] bg-[#fcfaf9]"
        />
      </main>
    </div>
  );
}