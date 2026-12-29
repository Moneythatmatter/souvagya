import Image from "next/image";
import { JourneyClosingSection } from "@/components/shared/JourneyClosingSection";
import { SiteFooter } from "@/components/shared/SiteFooter";
import type { SignatureText } from "@/components/shared/signaturePaths";
import { cn } from "@/lib/utils";

type PageFooterProps = {
  id?: string;
  lineOne?: string;
  lineTwo?: string;
  mobileLines?: readonly SignatureText[];
  variant?: "default" | "about";
  topHref?: string;
  showBackgroundImage?: boolean;
  backgroundImageSrc?: string;
  wrapperClassName?: string;
  closingClassName?: string;
  imageClassName?: string;
  footerClassName?: string;
  mutedClassName?: string;
};

export function PageFooter({
  id,
  lineOne,
  lineTwo,
  mobileLines,
  variant = "about",
  topHref = "/",
  showBackgroundImage = true,
  backgroundImageSrc = "/images/background-image/Footer-3.webp",
  wrapperClassName,
  closingClassName,
  imageClassName,
  footerClassName,
  mutedClassName = "text-[#3d3a36]",
}: PageFooterProps) {
  return (
    <div
      id={id}
      className={cn("relative overflow-x-clip bg-[#fcfaf9]", wrapperClassName)}
    >
      <JourneyClosingSection
        variant={variant}
        lineOne={lineOne}
        lineTwo={lineTwo}
        mobileLines={mobileLines}
        className={cn(
          showBackgroundImage
            ? "relative z-10 min-h-0! bg-transparent! pt-8! pb-0! sm:min-h-0! sm:pt-14! lg:pt-24! lg:pb-0!"
            : "relative z-10",
          closingClassName,
        )}
      />

      {showBackgroundImage && (
        <Image
          src={backgroundImageSrc}
          alt=""
          width={1774}
          height={887}
          className={cn(
            "pointer-events-none relative z-0 mt-6 h-auto w-full object-cover object-bottom opacity-100 select-none [mask-image:linear-gradient(to_bottom,transparent_0%,#000_20%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_20%)] sm:-mt-32 lg:-mt-48 xl:-mt-60",
            imageClassName,
          )}
          sizes="100vw"
          aria-hidden
        />
      )}

      <SiteFooter
        topHref={topHref}
        mutedClassName={mutedClassName}
        className={cn(
          showBackgroundImage && "border-t border-[#ece7e4] bg-[#fcfaf9]",
          footerClassName,
        )}
      />
    </div>
  );
}
