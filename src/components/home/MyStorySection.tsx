import Image from "next/image";
import {
  CalligraphySignature,
  StorySignatureQuote,
} from "@/components/shared/CalligraphySignature";
import { HotelKeyTag } from "./HotelKeyTag";
import { RiseSequence } from "./RiseSequence";
import { StoryPortraitReveal } from "./StoryPortraitReveal";

const storyImage = "/images/story-portrait.jpg";
const quoteAccent = "#cc5500";

export function MyStorySection() {
  return (
    <section id="about" className="bg-[#ebebeb] pt-16 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-28">
      <div className="mx-auto flex justify-center px-4 sm:px-6 lg:px-10">
        <div className="inline-flex max-w-full flex-col items-center gap-8 sm:gap-10 lg:flex-row lg:items-center lg:gap-7 xl:gap-11">
          <p
            className="pointer-events-none shrink-0 self-start pl-1 font-[family-name:var(--font-fasthand)] text-[clamp(3.25rem,11vw,4.75rem)] leading-none whitespace-nowrap text-[#c8c8c8] -rotate-[14deg] lg:self-center lg:pl-0 lg:text-[clamp(3.75rem,4.8vw,5.25rem)] lg:-rotate-[15deg] opacity-35"
            aria-hidden
          >
            <CalligraphySignature text="My story" />
          </p>

          <StoryPortraitReveal className="shrink-0">
            <div className="bg-white p-2.5 shadow-[0_4px_8px_rgba(0,0,0,0.08)]">
              <div className="relative aspect-square w-[min(76vw,268px)] sm:w-[292px] lg:w-[296px]">
                <Image
                  src={storyImage}
                  alt="Souvagya Mohapatra at an event"
                  fill
                  className="object-cover object-[center_18%]"
                  sizes="(max-width: 768px) 76vw, 296px"
                />
              </div>
            </div>
          </StoryPortraitReveal>

          <StorySignatureQuote accentColor={quoteAccent} />
        </div>
      </div>

<<<<<<< Updated upstream
      <div className="relative mx-auto mt-16 max-w-[59rem] px-6 text-center sm:mt-20 lg:mt-24">
        <p className="text-[11px] font-medium tracking-[0.2em] text-[#777] uppercase sm:text-[12px]">
          32+ years in hospitality. still looking ahead.
        </p>
        <p className="mt-5 font-[family-name:var(--font-poppins)] text-[clamp(1.25rem,2.4vw,2rem)] leading-[1.45] font-semibold text-[#1a1a1a]">
          Over 32 years, my journey has taken me from hotel operations to
          hospitality leadership across four countries. Recognised with an{" "}
          <span className="italic" style={{ color: quoteAccent }}>
            Honorary Doctorate from ICFAI University, Sikkim,
          </span>{" "}
          I continue to contribute to the industry that has shaped my life.
        </p>
        <HotelKeyTag className="pointer-events-none mx-auto mt-6 h-[5.5rem] w-auto !mix-blend-normal sm:absolute sm:right-2 sm:-bottom-10 sm:mt-0 sm:h-[6.5rem] lg:-right-10 lg:-bottom-12 lg:h-[7.25rem]" />
      </div>
=======
      <RiseSequence className="relative mx-auto mt-16 max-w-[54rem] px-6 text-center sm:mt-20 lg:mt-24">
        <div data-rise>
          <p className="text-[11px] font-medium tracking-[0.2em] text-[#777] uppercase sm:text-[12px]">
            32+ years in hospitality. still looking ahead.
          </p>
          <p className="mt-5 font-[family-name:var(--font-poppins)] text-[clamp(1.25rem,2.4vw,2rem)] leading-[1.45] font-normal text-[#1a1a1a]">
            Over 32 years, my journey has taken me from hotel operations to
            hospitality leadership across four countries. Recognised with an{" "}
            <span className="italic" style={{ color: quoteAccent }}>
              Honorary Doctorate from ICFAI University, Sikkim,
            </span>{" "}
            I continue to contribute to the industry that has shaped my life.
          </p>
          <HotelKeyTag className="pointer-events-none mx-auto mt-6 h-[5.5rem] w-auto !mix-blend-normal sm:absolute sm:right-2 sm:-bottom-10 sm:mt-0 sm:h-[6.5rem] lg:-right-10 lg:-bottom-12 lg:h-[7.25rem]" />
        </div>
      </RiseSequence>
>>>>>>> Stashed changes
    </section>
  );
}