import Image from "next/image";
import Link from "next/link";
import { AboutBoardroomSection } from "@/components/about/AboutBoardroomSection";
import { AboutCountriesSection } from "@/components/about/AboutCountriesSection";
import { AboutGrayToWhiteTransition } from "@/components/about/AboutGrayToWhiteTransition";
import { AboutGroundUpSection } from "@/components/about/AboutGroundUpSection";
import { ThirtyYearsSection } from "@/components/about/ThirtyYearsSection";
import { Navbar } from "@/components/home/Navbar";
import { ArrowLinkCTA } from "@/components/shared/ArrowLinkCTA";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { MeltyText } from "@/components/shared/MeltyText";

const accent = "#cc5500";
const linkedInUrl = "https://www.linkedin.com/";

const regions = [
  { name: "India", image: "/images/leadership-india.png", width: 324, height: 266 },
  { name: "Nepal", image: "/images/leadership-nepal-art.png", width: 337, height: 266 },
  { name: "Bhutan", image: "/images/leadership-bhutan-art.png", width: 331, height: 266 },
  { name: "Sri Lanka", image: "/images/leadership-sri-lanka-art.png", width: 331, height: 266 },
];

export function AboutPage() {
  return (
    <div className="overflow-x-clip text-[#222]">
      <div className="flex h-dvh w-full flex-col">
        <Navbar backgroundClassName="bg-[#ebebeb]" />

        <section className="relative flex min-h-0 w-full flex-1 flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#ebebeb] via-[#ebebeb] to-[#e5e5e5] px-6 pb-16 sm:pb-20 lg:px-10 lg:pb-24">
          <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center text-center">
            <p
              className="pointer-events-none mb-2 font-[family-name:var(--font-fasthand)] text-[clamp(2.5rem,4vw,3.5rem)] leading-none text-[#d8d8d8] opacity-35"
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
              className="text-center font-[family-name:var(--font-inter)] text-[clamp(2rem,6vw,80px)] font-semibold tracking-[-0.023em] text-[#111]"
              lineClassName="leading-[0.96] whitespace-nowrap"
              initialScaleX={1}
              initialScaleY={1.12}
              text={[
                "Behind the title",
                [
                  "there is a ",
                  { text: "story", style: { color: accent } },
                ],
                [{ text: "worth knowing.", style: { color: accent } }],
              ]}
            />
            <p className="hero-copy-rise mx-auto mt-5 max-w-[32rem] text-center text-[clamp(1rem,2vw,24px)] leading-[1.38] text-[#555] lg:leading-[33px]">
              A career shaped by people, places, and more than three decades of
              experience in hospitality.
            </p>
          </div>
        </section>
      </div>

      <main>

        {/* Philosophy */}
        <section
          className="relative isolate overflow-hidden bg-[#e5e5e5] bg-cover bg-center bg-no-repeat px-6 py-16 lg:px-10 lg:py-24"
          style={{
            backgroundImage: "url('/images/background-image/about-bg.png')",
          }}
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#e5e5e5] via-[#e5e5e5]/75 to-transparent sm:h-40"
            aria-hidden
          />
          <div className="relative z-10 mx-auto flex max-w-6xl flex-col items-center justify-center gap-10 text-center lg:flex-row lg:items-center lg:gap-16">
            <Image
              src="/images/about-philosophy.png"
              alt="Souvagya Mohapatra at a FICCI event in Odisha"
              width={520}
              height={520}
              className="h-auto w-[min(92vw,380px)] max-w-[420px] shrink-0 object-contain sm:w-[min(85vw,420px)] lg:max-w-[460px]"
              sizes="(max-width: 768px) 92vw, (max-width: 1024px) 420px, 460px"
            />
            <h2 className="max-w-xl text-2xl font-semibold leading-snug tracking-tight text-[#111] sm:max-w-2xl sm:text-3xl lg:max-w-md lg:text-left lg:text-[50px] ">
              It was never just about{" "}
              <span style={{ color: accent }}>managing hotels.</span> It was about
              understanding what makes them work.
            </h2>
          </div>

          <div className="relative z-10 mx-auto mt-16 max-w-3xl text-center lg:mt-24">
            <p className="text-[40px] text-[#444]">
              From The Oberoi Group to MAYFAIR and Atmosphere Core, each chapter
              brought a new perspective on
            </p>
            <p
              className="mt-6 font-[family-name:var(--font-fasthand)] text-[clamp(2.25rem,7vw,3.25rem)] leading-tight"
              style={{ color: accent }}
            >
              People, Places And Hospitality.
            </p>
          </div>
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#e5e5e5] to-transparent"
            aria-hidden
          />
        </section>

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
            className="relative flex h-full w-full items-center overflow-hidden bg-transparent px-6 py-8 lg:px-10 lg:py-12 motion-reduce:block motion-reduce:h-auto motion-reduce:bg-[#ececec] motion-reduce:py-16 lg:motion-reduce:pt-24 lg:motion-reduce:pb-28"
          >
            <div
              data-recognition-glow
              className="pointer-events-none absolute inset-0"
              aria-hidden
            >
              <div className="absolute top-8 left-10 size-56 rounded-full bg-white/70 blur-3xl" />
              <div className="absolute right-8 bottom-10 size-64 rounded-full bg-white/80 blur-3xl" />
            </div>
            <div className="relative mx-auto grid w-full max-w-9xl items-center gap-6 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-12">
              <figure className="relative mx-auto w-full max-w-[560px] lg:justify-self-start">
                <Image
                  src="/images/about-recognition.png"
                  alt="Souvagya Mohapatra receiving a doctorate at ICFAI University, Gangtok"
                  width={656}
                  height={483}
                  className="mx-auto h-auto max-h-[26svh] w-auto max-w-full object-contain sm:max-h-[34svh] lg:max-h-[58svh] lg:w-full"
                  sizes="(max-width: 1024px) 90vw, 560px"
                />
                <figcaption className="mt-2 pl-2 font-[family-name:var(--font-fasthand)] text-[1.75rem] text-[#cc5500] sm:pl-8 sm:text-[2.15rem] lg:pointer-events-none lg:absolute lg:top-full lg:left-0 lg:mt-2 lg:text-[2.4rem]">
                  a moment to remember
                </figcaption>
              </figure>
              <div>
                <p className="text-[15px] font-medium text-[#222] lg:text-[18px]">
                  2025 / ICFAI University, Gangtok
                </p>
                <h2 className="mt-2 text-[clamp(1.75rem,4.5vw,58px)] font-bold leading-[1.05] tracking-tight text-[#111] lg:mt-4 lg:text-[58px]">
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
          </section>

          {/* Close */}
          <section
            data-close-panel
            className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-transparent px-6 text-center opacity-0 motion-reduce:static motion-reduce:block motion-reduce:bg-white motion-reduce:pt-24 motion-reduce:pb-20 motion-reduce:opacity-100 lg:motion-reduce:pt-32 lg:motion-reduce:pb-28"
          >
            <p
              data-close-item
              className="font-[family-name:var(--font-fasthand)] text-[clamp(2.4rem,5.3vw,4.2rem)] leading-none text-[#cc5500]"
            >
              the journey continues...
            </p>
            <div data-close-item className="mt-3">
              <p className="font-[family-name:var(--font-fasthand)] text-[clamp(3.15rem,7.3vw,5.85rem)] leading-[0.92] text-[#1a1a1a]">
                The story continues through
              </p>
              <p className="font-[family-name:var(--font-fasthand)] text-[clamp(3.15rem,7.3vw,5.85rem)] leading-[0.92] text-[#1a1a1a]">
                every new responsibility
              </p>
            </div>
            <div
              data-close-item
              className="mt-10 flex items-center justify-center gap-2 sm:mt-12"
            >
              <Image
                src="/images/hotel-keycard.png"
                alt=""
                width={120}
                height={120}
                className="h-[4.75rem] w-auto -rotate-[8deg] object-contain sm:h-[5.25rem]"
                aria-hidden
              />
              <div className="w-[15.5rem]">
                <ArrowLinkCTA
                  href={linkedInUrl}
                  label="Find Souvagya on LinkedIn"
                  variant="accent"
                  external
                />
              </div>
            </div>
          </section>
        </AboutGrayToWhiteTransition>

        <footer className="border-t border-[#ebebeb] bg-white px-4 py-5 sm:px-6 lg:px-10">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 text-[10px] font-medium tracking-[0.14em] text-[#c4c4c4] uppercase sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:text-[11px]">
            <span>Souvagya Mohapatra</span>
            <span className="hidden text-center sm:block">
              Hospitality. Leadership. Tourism.
            </span>
            <Link
              href="/"
              className="text-center transition-colors hover:text-[#999] sm:text-left"
            >
              Back to the beginning ↑
            </Link>
            <span className="text-center sm:text-right">© 2026</span>
          </div>
        </footer>
      </main>
    </div>
  );
}