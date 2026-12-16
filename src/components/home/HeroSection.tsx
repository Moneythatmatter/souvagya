import Image from "next/image";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { MeltyText } from "@/components/shared/MeltyText";
import { DecorativeScript } from "./DecorativeScript";
import { HotelKeyTag } from "./HotelKeyTag";
import { PortraitFrame } from "./PortraitFrame";

const accent = "#cc5500";
const heroImage = "/images/hero/souvagya-mohapatra.png";
const heroBackdrop =
  "/images/background-image/hero-background.png";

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
        className={`text-[18px] font-semibold leading-none text-[#222] lg:text-[19px] ${centered ? "mt-2" : ""
          }`}
      >
        Hello, I&apos;m
      </p>
      <MeltyText
        as="h1"
        text={["Dr. Souvagya", "Mohapatra"]}
        className="mt-2.5 w-full font-['Times_New_Roman',Times,serif] text-[clamp(3.438rem,6.7vw,6.75rem)] tracking-[-0.025em] text-[#111]"
        lineClassName="leading-[0.98] lg:leading-[0.98] lg:whitespace-nowrap"
        initialScaleX={1}
        initialScaleY={1.12}
      />
      <p
        className={`hero-copy-rise w-full text-[15px] font-medium leading-[1.5] lg:mt-4 lg:text-[18.5px] lg:leading-[1.5] ${centered ? "mt-3" : ""
          }`}
        style={{ color: accent }}
      >
        Managing Director – South Asia{" "}
        <br className={centered ? "block lg:hidden" : "hidden"} />
        Atmosphere Core
      </p>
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
    <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_90%_60%_at_50%_28%,#ffffff_0%,transparent_58%),linear-gradient(to_bottom,#ffffff_0%,#fdfaf6_42%,#fcf6f0_72%,#FBF3EC_100%)] pt-24 sm:pt-28 lg:pt-28">
      <div className="pointer-events-none absolute inset-0 z-[1]">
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
          className="absolute inset-0 bg-gradient-to-b from-white/95 from-15% via-white/75 via-45% to-transparent lg:hidden"
          aria-hidden
        />
        <div
          className="absolute inset-y-0 left-0 hidden w-[64%] bg-[radial-gradient(ellipse_75%_75%_at_34%_48%,rgba(255,255,255,0.92)_0%,rgba(255,255,255,0.72)_50%,transparent_82%),linear-gradient(to_right,rgba(255,255,255,0.95)_0%,rgba(255,255,255,0.8)_48%,transparent_100%)] lg:block"
          aria-hidden
        />
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-28 bg-gradient-to-t from-[#FBF3EC] from-24% via-[#FBF3EC]/85 via-55% to-transparent sm:h-36 lg:h-44 xl:h-48"
        aria-hidden
      />

      <div className="relative mx-auto max-w-[1280px] px-5 pt-4 pb-10 sm:px-8 lg:px-10 lg:pt-6 lg:pb-0">
        {/* Mobile & Tablet layout */}
        <div className="relative z-40 flex flex-col items-center lg:hidden">
          <div className="relative w-full max-w-[23rem] pt-10">
            <DecorativeScript className="top-0 left-2 z-10 origin-left -rotate-[12deg] text-[clamp(2rem,8vw,2.75rem)] leading-[0.86] opacity-35">
              <span className="block">
                <CalligraphySignature
                  text="Hospitality"
                  trigger="mount"
                  lineHeight={0.86}
                  delay={0.15}
                />
              </span>
              <span className="mt-1 block pl-8">
                <CalligraphySignature
                  text="People"
                  trigger="mount"
                  lineHeight={0.86}
                  delay={0.72}
                />
              </span>
            </DecorativeScript>

            <IntroBlock centered className="relative z-20 w-full" />
          </div>

          <div className="relative mt-2 mb-3 w-full max-w-[29rem]">
            <HotelKeyTag className="absolute bottom-[16%] left-2 z-30 h-[5.25rem] w-[2.75rem] !mix-blend-normal" />

            <div className="relative z-20 mx-auto w-[min(100vw,470px)]">
              <div className="hero-portrait-rise">
                <PortraitFrame
                  src={heroImage}
                  alt="Dr. Souvagya Mohapatra"
                  variant="hero"
                  priority
                />
              </div>
            </div>

            <DecorativeScript className="right-1 bottom-[8%] z-30 origin-right -rotate-[14deg] text-right text-[clamp(1.95rem,7.8vw,2.65rem)] leading-[0.88] opacity-35">
              <span className="mb-1.5 block">
                <CalligraphySignature
                  text="Honorary"
                  trigger="mount"
                  lineHeight={0.88}
                  align="right"
                  delay={0.25}
                />
              </span>
              <span className="block pr-5">
                <CalligraphySignature
                  text="Doctorate"
                  trigger="mount"
                  lineHeight={0.88}
                  align="right"
                  delay={0.75}
                />
              </span>
            </DecorativeScript>
          </div>

          <BioCopy centered className="mt-4" />
        </div>

        {/* Desktop layout */}
        <div className="hidden lg:grid lg:min-h-[680px] lg:grid-cols-12 lg:items-end xl:min-h-[760px]">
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
