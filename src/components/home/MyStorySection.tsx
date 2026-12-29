import Image from "next/image";
import {
  CalligraphySignature,
  StorySignatureQuote,
} from "@/components/shared/CalligraphySignature";
import { StoryPortraitReveal } from "./StoryPortraitReveal";
import StoryScrollTrail from "./StoryScrollTrail";

const storyImage = "/images/story-portrait.webp";
const quoteAccent = "#cc5500";

export function MyStorySection() {
  return (
    <section
      id="about"
      className="relative overflow-x-clip bg-[#ebebeb] pt-16 sm:pt-20 lg:pt-24"
    >
      <div className="relative">
        <Image
          src="/images/background-image/04-Story-Heritage-Hotel.webp"
          alt=""
          width={1200}
          height={1310}
          className="pointer-events-none absolute top-2 left-0 z-0 hidden w-[clamp(140px,18vw,280px)] opacity-100 mix-blend-multiply select-none md:block"
          sizes="(max-width: 768px) 0px, 280px"
          aria-hidden
        />
        <Image
          src="/images/background-image/05-Story-Garden-Veranda.webp"
          alt=""
          width={1240}
          height={1269}
          className="pointer-events-none absolute top-2 right-0 z-0 hidden w-[clamp(140px,18vw,280px)] opacity-100 mix-blend-multiply select-none md:block"
          sizes="(max-width: 768px) 0px, 280px"
          aria-hidden
        />

        <div className="relative z-10 mx-auto flex justify-center px-4 sm:px-6 lg:px-10">
        <div className="inline-flex max-w-full flex-col items-center gap-12 sm:gap-10 lg:flex-row lg:items-center lg:gap-7 xl:gap-11">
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
      </div>

      <StoryScrollTrail />
    </section>
  );
}