import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { MeltyText } from "@/components/shared/MeltyText";
import { DecorativeScript } from "./DecorativeScript";
import { HotelKeyTag } from "./HotelKeyTag";
import { PortraitFrame } from "./PortraitFrame";

const accent = "#cc5500";
const heroImage = "/images/hero-main.png";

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
        className={`text-[18px] font-semibold leading-none text-[#222] ${centered ? "mt-2" : "mt-8"
          }`}
      >
        Hello, I&apos;m
      </p>
      <MeltyText
        as="h1"
        text={["Dr. Souvagya", "Mohapatra"]}
        className="mt-2 w-full font-[family-name:var(--font-inter)] text-[clamp(2.35rem,4.85vw,5.75rem)] font-semibold tracking-[-0.023em] text-[#111]"
        lineClassName="leading-[1.02] lg:leading-[clamp(2.35rem,4.6vw,5.4rem)] lg:whitespace-nowrap"
        initialScaleX={1}
        initialScaleY={1.12}
      />
      <p
        className={`hero-copy-rise w-full text-[15px] font-medium leading-[1.5] lg:mt-4.5 lg:text-[18.5px] lg:leading-[1.55] ${centered ? "mt-3" : "mt-7"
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

function BioBlock({ className = "" }: { className?: string }) {
  return (
    <div className={` ${className} flex justify-center items-center flex-col`}>
      <p className="hero-copy-rise box-border w-full max-w-[25.5rem] pr-6 text-left font-[family-name:var(--font-open-sans)] text-[18px] font-normal leading-[29px] tracking-normal text-[#363535] sm:pr-8 lg:max-w-[24rem] lg:pr-14 xl:pr-20">
        <span className="block sm:whitespace-nowrap">
          From hotel operations to regional leadership.
        </span>
        <span className="block sm:whitespace-nowrap">
          A journey shaped by people, places, and
        </span>
        <span className="block sm:whitespace-nowrap">
          more than three decades of experience.
        </span>

      </p>
      <HotelKeyTag className="mt-7 h-[10rem] w-[5.25rem] sm:h-[10.5rem] sm:w-[5.5rem]" />
    </div>
  );
}

export function HeroSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[radial-gradient(ellipse_90%_60%_at_50%_28%,#fafafa_0%,transparent_58%),linear-gradient(to_bottom,#ffffff_0%,#f6f6f6_42%,#efefef_72%,#ebebeb_100%)] pt-6 sm:pt-10 lg:pt-12">
      <div className="pointer-events-none absolute inset-0 z-[1]">
        <DecorativeScript className="top-[19%] left-[10%] origin-left -rotate-[15deg] text-[clamp(3.25rem,11vw,118px)] leading-[0.86] opacity-35 max-lg:hidden">
          <span className="block">
            <CalligraphySignature
              text="Hospitality"
              trigger="mount"
              lineHeight={0.86}
              delay={0.15}
            />
          </span>
          <span className="mt-1 block pl-10 md:pl-14">
            <CalligraphySignature
              text="People"
              trigger="mount"
              lineHeight={0.86}
              delay={0.72}
            />
          </span>
        </DecorativeScript>
        <DecorativeScript className="right-[2%] bottom-[24%] left-[69%] origin-right -rotate-[15deg] text-right text-[clamp(2.6rem,8vw,100px)] leading-[0.88] opacity-35 max-lg:hidden lg:right-[8%]">
          <span className="mb-3 block lg:mb-5">
            <CalligraphySignature
              text="Honorary"
              trigger="mount"
              lineHeight={0.88}
              align="right"
              delay={0.25}
            />
          </span>
          <span className="block pr-10 md:pr-14">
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

      <div className="relative z-10 mx-auto min-h-0 max-w-[1240px] px-5 pt-4 pb-9 sm:px-8 lg:min-h-[680px] lg:px-10 lg:pt-6 lg:pb-19">
        <div className="relative z-30 flex flex-col items-center lg:hidden">
          <IntroBlock centered className="relative z-30 w-full max-w-[22rem]" />

          <div className="relative mt-6 w-full max-w-[23rem]">
            <DecorativeScript className="top-[2%] left-1 z-10 origin-left -rotate-[15deg] text-[clamp(2.15rem,8.5vw,3rem)] leading-[0.86] opacity-35">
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

            <HotelKeyTag className="absolute top-[38%] left-2 z-30 h-[5.25rem] w-[2.75rem] !mix-blend-normal" />

            <div className="relative z-20 mx-auto w-[min(78vw,320px)]">
              <div className="hero-portrait-rise">
                <PortraitFrame
                  src={heroImage}
                  alt="Dr. Souvagya Mohapatra"
                  variant="hero"
                  priority
                />
              </div>
            </div>

            <DecorativeScript className="right-1 bottom-[8%] z-30 origin-right -rotate-[15deg] text-right text-[clamp(1.95rem,7.8vw,2.75rem)] leading-[0.88] opacity-35">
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

          <p className="hero-copy-rise mt-4 max-w-[22rem] text-center font-[family-name:var(--font-open-sans)] text-[17px] leading-[1.55] font-normal text-[#363535]">
            From hotel operations to regional leadership. A journey shaped by
            people, places, and more than three decades of experience.
          </p>
        </div>

        <div className="pointer-events-none absolute bottom-14 left-1/2 z-20 hidden w-[min(46vw,562px)] -translate-x-[52%] lg:block">
          <div className="hero-portrait-rise">
            <PortraitFrame
              src={heroImage}
              alt="Dr. Souvagya Mohapatra"
              variant="hero"
              priority
            />
          </div>
        </div>

        <div className="relative z-30 hidden min-h-[inherit] lg:block">
          <BioBlock className="absolute top-[46%] left-[5%] xl:left-[2%]" />
          <IntroBlock className="absolute top-[11%] left-[56%] z-40 w-[min(42vw,32.5rem)] pl-6 xl:left-[57%] xl:top-[10.5%] xl:pl-8" />
        </div>
      </div>
    </section>
  );
}