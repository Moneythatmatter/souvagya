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
const linkedInUrl = "https://www.linkedin.com/";

const regions = [
  { name: "India", image: "/images/leadership-india.webp", width: 324, height: 266 },
  { name: "Nepal", image: "/images/leadership-nepal-art.webp", width: 337, height: 266 },
  { name: "Bhutan", image: "/images/leadership-bhutan-art.webp", width: 331, height: 266 },
  { name: "Sri Lanka", image: "/images/leadership-sri-lanka-art.webp", width: 331, height: 266 },
];

export function AboutPage() {
  return (
    <div className="overflow-x-clip text-[#222]">
      <Navbar backgroundClassName="bg-[#ebebeb]" />

      <section className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#ebebeb] px-6 pt-6 pb-8 sm:pt-8 sm:pb-10 lg:px-10 lg:pt-8 lg:pb-10">
        <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center text-center">
          <p
            className="pointer-events-none mt-4 mb-3 -rotate-[6deg] font-[family-name:var(--font-fasthand)] text-[clamp(2.5rem,4vw,3.5rem)] leading-none text-[#a3a3a3] opacity-60 sm:mb-6"
            aria-hidden
          >
            <CalligraphySignature
              text="My story"
              align="center"
              trigger="mount"
              delay={0.15}
            />
          </p>
          <MeltyText
            as="h1"
            className="text-center font-[family-name:var(--font-inter)] text-[clamp(2rem,6vw,77px)] font-normal tracking-[-0.023em] text-[#111]"
            lineClassName="leading-[0.96] whitespace-nowrap"
            initialScaleX={1}
            initialScaleY={1.12}
            text={[
              "Behind the title there is a ",
              [
                { text: "story worth knowing.", style: { color: accent } },
              ]
            ]}
          />
          {/* <p className="hero-copy-rise mx-auto mt-5 max-w-[40rem] text-center text-[clamp(1rem,2vw,21px)] leading-[1.38] text-[#555] lg:leading-[25.6px]">
            A career shaped by people, places, and more than three decades of
            experience in hospitality.
          </p> */}
        </div>
      </section>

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
          mutedClassName="text-[#777]"
          className="border-t border-[#ece7e4] bg-[#fcfaf9]"
        />
      </main>
    </div>
  );
}