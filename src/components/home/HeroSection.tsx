import Image from "next/image";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { MeltyText } from "@/components/shared/MeltyText";
import { HotelKeyTag } from "./HotelKeyTag";
import { PortraitFrame } from "./PortraitFrame";

const accent = "#cc5500";
const heroImage = "/images/hero/souvagya-mohapatra.webp";
const heroBackdrop =
  "/images/background-image/01-Hero-Odisha-Hotel-Backdrop.webp";

function IntroBlock({
  className = "",
  centered = false,
}: {
  className?: string;
  centered?: boolean;
}) {
  return (
    <div
      className={`flex flex-col ${centered ? "items-center text-center" : "items-start text-left"
        } ${className}`}
    >
      <p
        className={`font-['Times_New_Roman',Times,serif] text-[19px] font-semibold leading-none text-[#1f1e1d] lg:text-[22px] ${centered ? "mt-2" : ""
          }`}
      >
        Hello, I&apos;m
      </p>
      <MeltyText
        as="h1"
        text={["Managing", "Director"]}
        className="mt-2.5 w-full font-['Times_New_Roman',Times,serif] text-[clamp(3.6rem,7.2vw,7.1rem)] tracking-[-0.025em] text-[#111]"
        lineClassName="leading-[0.94] lg:leading-[0.94] lg:whitespace-nowrap"
        initialScaleX={1}
        initialScaleY={1.12}
      />
      <div
        className={`hero-copy-rise w-full font-['Times_New_Roman',Times,serif] ${centered ? "mt-3" : "mt-4 lg:mt-5"
          }`}
      >
        <p
          className="text-[clamp(1.45rem,2.4vw,2.2rem)] font-semibold leading-[1.18] tracking-[-0.01em]"
          style={{ color: accent }}
        >
          Dr. Souvagya Mohapatra
        </p>
        <p className="mt-1 text-[clamp(1.1rem,1.65vw,1.45rem)] font-normal leading-[1.3] text-[#2c2b29]">
          Atmosphere Core
        </p>
        <p className="mt-0.5 text-[clamp(1rem,1.45vw,1.28rem)] font-normal leading-[1.3] text-[#363535]">
          (India, Nepal, Bhutan and Sri Lanka)
        </p>
      </div>
    </div>
  );
}

function BioCopy({
  className = "",
  centered = false,
}: {
  className?: string;
  centered?: boolean;
}) {
  return (
    <p
      className={`hero-copy-rise font-[family-name:var(--font-open-sans)] text-[17px] leading-[1.62] font-normal text-[#363535] lg:text-[18px] lg:leading-[1.68] ${centered ? "max-w-[23rem] text-center" : "max-w-[27.5rem] text-left"
        } ${className}`}
    >
      From hotel operations to regional leadership. A journey shaped by people,
      places, and more than three decades of experience.
    </p>
  );
}

export function HeroSection() {
  return (
    <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[radial-gradient(ellipse_90%_60%_at_50%_28%,#fafafa_0%,transparent_58%),linear-gradient(to_bottom,#ffffff_0%,#f6f6f6_42%,#efefef_72%,#ebebeb_100%)] pt-20 sm:pt-24 lg:block lg:pt-28">
      <div className="pointer-events-none absolute inset-0 z-[1] hidden lg:block">
        <div className="absolute right-0 bottom-16 w-[116%] max-w-[640px] sm:bottom-20 sm:w-[96%] sm:max-w-none lg:bottom-50 lg:w-[88%] xl:bottom-60 xl:w-[84%]">
          <Image
            src={heroBackdrop}
            alt=""
            width={1774}
            height={887}
            priority
            sizes="(max-width: 1024px) 100vw, 86vw"
            className="h-auto w-full mix-blend-multiply select-none [mask-image:linear-gradient(to_top,transparent_0%,rgba(0,0,0,0.65)_12%,#000_26%)] [-webkit-mask-image:linear-gradient(to_top,transparent_0%,rgba(0,0,0,0.65)_12%,#000_26%)]"
            aria-hidden
          />
        </div>
        <div
          className="absolute inset-y-0 left-0 w-[48%] bg-gradient-to-r from-white/75 via-[#f6f6f6]/35 to-transparent"
          aria-hidden
        />
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 hidden h-28 bg-gradient-to-t from-[#ebebeb] from-24% via-[#ebebeb]/85 via-55% to-transparent sm:h-36 lg:block lg:h-44 xl:h-48"
        aria-hidden
      />

      <div className="relative mx-auto flex w-full max-w-[1280px] flex-1 flex-col px-5 pt-2 pb-8 sm:px-8 lg:block lg:px-10 lg:pt-6 lg:pb-0">
        {/* Mobile & Tablet layout */}
        <div className="relative z-40 flex flex-1 flex-col items-center justify-evenly gap-4 lg:hidden">
          <IntroBlock centered className="relative z-20 w-full max-w-[23rem]" />

          <div className="relative -mx-5 flex w-[calc(100%+2.5rem)] justify-center sm:-mx-8 sm:w-[calc(100%+4rem)]">
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 z-10 overflow-hidden"
              aria-hidden
            >
              <Image
                src={heroBackdrop}
                alt=""
                width={1774}
                height={887}
                priority
                sizes="100vw"
                className="-ml-[32%] h-auto w-[132%] max-w-none opacity-95 mix-blend-multiply select-none sm:-ml-[18%] sm:w-[118%]"
              />
            </div>

            <div className="relative z-20 mx-auto w-[min(78vw,315px)] sm:w-[min(60vw,360px)]">
              <div className="hero-portrait-rise">
                <PortraitFrame
                  src={heroImage}
                  alt="Dr. Souvagya Mohapatra"
                  variant="hero"
                  priority
                />
              </div>
            </div>

            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-14 bg-gradient-to-t from-[#efefef] via-[#efefef]/75 to-transparent"
              aria-hidden
            />
          </div>

          <BioCopy centered className="relative z-30 max-w-[22.5rem]" />
        </div>

        {/* Desktop layout */}
        <div className="hidden lg:grid lg:min-h-[calc(100svh-8.5rem)] lg:grid-cols-12 lg:items-end xl:min-h-[calc(100svh-8.5rem)]">
          <div className="relative z-40 col-span-6 self-center pt-14 pb-10 xl:pt-1 xl:pb-12">
            {/* <DecorativeScript className="top-1 left-6 z-10 origin-left -rotate-[12deg] text-[clamp(2.7rem,4.5vw,4rem)] leading-[0.86] opacity-35 xl:left-130">
              <span className="block">
                <CalligraphySignature
                  text="Hospitality"
                  trigger="mount"
                  lineHeight={0.86}
                  delay={0.15}
                />
              </span>
              <span className="mt-1 block pl-10 xl:pl-12">
                <CalligraphySignature
                  text="People"
                  trigger="mount"
                  lineHeight={0.86}
                  delay={0.72}
                />
              </span>
            </DecorativeScript> */}

            <IntroBlock className="relative z-20" />

            <BioCopy className="mt-5 xl:mt-6" />

            <div className="mt-6 flex items-center gap-8 xl:mt-7 xl:gap-12">
              <HotelKeyTag className="h-[6.5rem] w-[3.6rem] shrink-0 !mix-blend-normal xl:h-[7.25rem] xl:w-[4rem]" />

              <p
                className="pointer-events-none origin-left -rotate-[12deg] font-[family-name:var(--font-fasthand)] text-[clamp(2.35rem,3.8vw,3.45rem)] leading-[0.88] text-[#c8c8c8] opacity-35 select-none"
                aria-hidden
              >
                <span className="mb-1.5 block">
                  <CalligraphySignature
                    text="Honorary"
                    trigger="mount"
                    lineHeight={0.88}
                    delay={0.25}
                  />
                </span>
                <span className="block pl-8 xl:pl-10">
                  <CalligraphySignature
                    text="Doctorate"
                    trigger="mount"
                    lineHeight={0.88}
                    delay={0.75}
                  />
                </span>
              </p>
            </div>
          </div>

          <div className="pointer-events-none relative z-20 col-span-6 flex justify-start self-end lg:pb-8 xl:pb-10">
            <div className="w-[min(58vw,780px)] shrink-0 lg:-ml-24 xl:w-[min(60vw,800px)] xl:-ml-28">
              <div className="hero-portrait-rise">
                <PortraitFrame
                  src={heroImage}
                  alt="Dr. Souvagya Mohapatra"
                  variant="hero"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
