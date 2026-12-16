import Image from "next/image";
import { ArrowLinkCTA } from "@/components/shared/ArrowLinkCTA";
import {
  CalligraphySequence,
  CalligraphySignature,
} from "@/components/shared/CalligraphySignature";
import { SiteFooter } from "@/components/shared/SiteFooter";

const linkedInUrl = "https://www.linkedin.com/";

export function JourneyContinuesSection() {
  return (
    <section
      id="connect"
      className="relative overflow-x-clip border-t border-[#f0f0f0] bg-white"
    >
      <div className="relative z-10 mx-auto max-w-6xl overflow-hidden px-6 pt-16 pb-0 text-center sm:px-8 lg:pt-24">
        <div className="relative z-10 mx-auto w-fit max-w-full">
          <Image
            src="/images/hotel-keycard.png"
            alt=""
            width={120}
            height={120}
            className="absolute bottom-[0.15em] left-0 h-16 w-auto -translate-x-[78%] -rotate-[8deg] object-contain sm:h-[4.75rem] sm:-translate-x-[82%]"
            aria-hidden
          />
          <CalligraphySequence
            className="text-left"
            lineHeight={1.05}
            lineClassName="font-[family-name:var(--font-fasthand)] text-[clamp(2.15rem,7.2vw,4.75rem)] leading-[1.05] text-[#1a1a1a]"
            lines={[
              { text: "More places to shape.", delay: 0.1 },
              {
                text: "More stories ahead.",
                delay: 1.3,
                className: "mt-1",
              },
            ]}
          />
        </div>

        <div className="relative z-10 mx-auto mt-10 max-w-[15rem] sm:mt-12">
          <ArrowLinkCTA
            href={linkedInUrl}
            label="Find Souvagya on LinkedIn"
            variant="accent"
            external
          />
        </div>

        <div className="mx-auto mt-4 flex justify-center px-4 pt-6 pb-0 sm:pt-8">
          <p
            className="pointer-events-none w-fit max-w-[min(94vw,34rem)] -rotate-[6deg] font-[family-name:var(--font-fasthand)] text-[clamp(2.5rem,10vw,4.25rem)] leading-[0.92] text-[#ededed] opacity-35 select-none"
            aria-hidden
          >
            <CalligraphySignature
              text="the journey continues..."
              align="center"
              lineHeight={0.92}
            />
          </p>
        </div>
      </div>

      <Image
        src="/images/background-image/17-Footer-Odisha-Hospitality-Panorama.webp"
        alt=""
        width={2172}
        height={724}
        className="pointer-events-none relative z-0 -mt-12 h-auto w-full object-cover object-bottom opacity-100 mix-blend-multiply select-none sm:-mt-20 lg:-mt-32 xl:-mt-36"
        sizes="100vw"
        aria-hidden
      />

      <SiteFooter topHref="#home" mutedClassName="text-[#777]" />
    </section>
  );
}