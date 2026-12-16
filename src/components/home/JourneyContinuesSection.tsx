import Image from "next/image";
import { JourneyClosingSection } from "@/components/shared/JourneyClosingSection";
import { SiteFooter } from "@/components/shared/SiteFooter";

export function JourneyContinuesSection() {
  return (
    <div
      id="connect"
      className="relative overflow-x-clip border-t border-[#efe4d8] bg-[#FBF3EC]"
    >
      <JourneyClosingSection
        variant="about"
        lineOne="More places to shape."
        lineTwo="More stories ahead."
        className="relative z-10 min-h-0! bg-transparent! pt-16! pb-4! sm:min-h-0! lg:pt-24! lg:pb-6!"
      />

      <Image
        src="/images/background-image/footer.png"
        alt=""
        width={2172}
        height={724}
        className="pointer-events-none relative z-0 -mt-12 h-auto w-full object-cover object-bottom opacity-100 select-none [mask-image:linear-gradient(to_bottom,transparent_0%,#000_22%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_22%)] sm:-mt-20 lg:-mt-32 xl:-mt-36"
        sizes="100vw"
        aria-hidden
      />

      <SiteFooter
        topHref="#home"
        mutedClassName="text-[#777]"
        className="border-t border-[#efe4d8] bg-[#FBF3EC]"
      />
    </div>
  );
}
