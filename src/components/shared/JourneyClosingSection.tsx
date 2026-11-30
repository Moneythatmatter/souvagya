import Image from "next/image";
import Link from "next/link";

const accent = "#cc5500";
const linkedInUrl = "https://www.linkedin.com/";

type JourneyClosingSectionProps = {
  lineOne?: string;
  lineTwo?: string;
  showKeyTag?: boolean;
  className?: string;
};

export function JourneyClosingSection({
  lineOne = "Shaping destinations.",
  lineTwo = "Creating possibilities.",
  className = "",
}: JourneyClosingSectionProps) {
  return (
    <section className={`bg-white px-6 pt-24 pb-20 text-center lg:pt-32 lg:pb-28 ${className}`}>
      <p className="font-[family-name:var(--font-fasthand)] text-[clamp(2.4rem,5.3vw,4.2rem)] leading-none text-[#cc5500]">
        the journey continues...
      </p>
      <div className="mt-3">
        <p className="font-[family-name:var(--font-fasthand)] text-[clamp(3.15rem,7.3vw,5.85rem)] leading-[0.92] text-[#1a1a1a]">
          {lineOne}
        </p>
        <p className="font-[family-name:var(--font-fasthand)] text-[clamp(3.15rem,7.3vw,5.85rem)] leading-[0.92] text-[#1a1a1a]">
          {lineTwo}
        </p>
      </div>
      <div className="mt-10 flex items-center justify-center gap-2 sm:mt-12">
        <Image
          src="/images/hotel-keycard.png"
          alt=""
          width={120}
          height={120}
          className="h-[4.75rem] w-auto -rotate-[8deg] object-contain sm:h-[5.25rem]"
          aria-hidden
        />
        <div className="w-[15.5rem]">
          <Link
            href={linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 text-[15px] font-medium tracking-[0.01em]"
            style={{ color: accent }}
          >
            Find Souvagya on LinkedIn
            <span className="text-[17px] leading-none" aria-hidden>
              ↗
            </span>
          </Link>
          <div className="mt-2.5 h-px w-full bg-[#cfcfcf]" aria-hidden />
        </div>
      </div>
    </section>
  );
}
