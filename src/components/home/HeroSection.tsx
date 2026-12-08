import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { DecorativeScript } from "./DecorativeScript";
import { HotelKeyTag } from "./HotelKeyTag";
import { PortraitFrame } from "./PortraitFrame";

const accent = "#cc5500";
const heroImage = "/images/hero-main.png";

function IntroBlock({ className = "" }: { className?: string }) {
  return (
    <div className={`flex flex-col items-start text-left ${className}`}>
      <p className="text-[18px] font-semibold leading-none text-[#222] mt-8">
        Hello, I&apos;m
      </p>
      <h1 className="mt-2 w-full font-[family-name:var(--font-inter)] text-[clamp(2.35rem,4.85vw,5.75rem)] font-semibold tracking-[-0.023em] text-[#111]">
        <span className="block leading-[clamp(2.2rem,4.45vw,5.25rem)] whitespace-nowrap">
          Dr.&nbsp;Souvagya
        </span>
        <span className="block leading-[clamp(2.2rem,4.45vw,5.25rem)]">
          Mohapatra
        </span>
      </h1>
      <p
        className="mt-7 w-full text-[15px] font-medium leading-[1.5] lg:mt-4.5 lg:text-[18.5px] lg:leading-[1.55]"
        style={{ color: accent }}
      >
        Managing Director – South Asia Atmosphere Core
      </p>
    </div>
  );
}

function BioBlock({ className = "" }: { className?: string }) {
  return (
    <div className={` ${className} flex justify-center items-center flex-col`}>
<<<<<<< Updated upstream
      <p className="box-border w-full max-w-[25.5rem] pr-6 text-left font-[family-name:var(--font-open-sans)] text-[18px] font-normal leading-[29px] tracking-normal text-[#363535] sm:pr-8 lg:max-w-[24rem] lg:pr-14 xl:pr-20">
=======
      <p className="hero-copy-rise box-border w-full max-w-[25.5rem] pr-6 text-left font-[family-name:var(--font-open-sans)] text-[21px] font-normal leading-[29px] tracking-normal text-[#363535] sm:pr-8 lg:max-w-[24rem] lg:pr-14 xl:pr-20">
>>>>>>> Stashed changes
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
        <DecorativeScript className="top-4 left-[4%] origin-left -rotate-[15deg] text-[clamp(3.25rem,11vw,118px)] leading-[0.86] opacity-35 lg:top-[19%] lg:left-[7%]">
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
        <div className="relative z-30 flex flex-col lg:hidden">
          <p className="hero-copy-rise mt-36 max-w-[21rem] font-[family-name:var(--font-open-sans)] text-[18px] leading-[1.45] font-normal text-[#666]">
            From hotel operations to regional leadership. A journey shaped by people, places, and more than three decades of experience.
          </p>

          <div className="relative mt-8">
            <HotelKeyTag className="absolute top-[34%] left-0 z-20 h-[6.75rem] w-[3.5rem] !mix-blend-normal" />
            <div className="relative ml-auto w-[min(72vw,300px)]">
              <div className="hero-portrait-rise">
                <PortraitFrame
                  src={heroImage}
                  alt="Dr. Souvagya Mohapatra"
                  variant="hero"
                  priority
                />
              </div>
              <DecorativeScript className="right-1 bottom-[20%] origin-right -rotate-[15deg] text-right text-[clamp(2.15rem,8vw,3rem)] leading-[0.88] opacity-35">
                <span className="mb-2 block">
                  <CalligraphySignature
                    text="Honorary"
                    trigger="mount"
                    lineHeight={0.88}
                    align="right"
                    delay={0.25}
                  />
                </span>
                <span className="block pr-6">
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
          </div>

          <IntroBlock className="relative z-30 mt-1 w-full max-w-[20.5rem]" />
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