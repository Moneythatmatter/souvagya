import Image from "next/image";
import { JourneyClosingSection } from "@/components/shared/JourneyClosingSection";
import { SiteFooter } from "@/components/shared/SiteFooter";

export function JourneyContinuesSection() {
  return (
    <div
      id="connect"
      className="relative overflow-x-clip border-t border-[#f0f0f0] bg-[#fcfaf9]"
    >
      <JourneyClosingSection
        variant="about"
        lineOne="More places to shape."
        lineTwo="More stories ahead."
        className="relative z-10 min-h-0! bg-transparent! pt-16! pb-0! sm:min-h-0! lg:pt-24! lg:pb-0!"
      />

      <Image
        src="/images/background-image/Footer-3.png"
        alt=""
        width={1774}
        height={887}
        className="pointer-events-none relative z-0 -mt-20 h-auto w-full object-cover object-bottom opacity-100 select-none [mask-image:linear-gradient(to_bottom,transparent_0%,#000_20%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_20%)] sm:-mt-32 lg:-mt-48 xl:-mt-60"
        sizes="100vw"
        aria-hidden
      />

      <SiteFooter
        topHref="#home"
        mutedClassName="text-[#777]"
        className="border-t border-[#ece7e4] bg-[#fcfaf9]"
      />
    </div>
  );
}
