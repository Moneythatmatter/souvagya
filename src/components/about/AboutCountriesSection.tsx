import Image from "next/image";
import { SplitJumpText, type TextSegment } from "@/components/home/StoryScrollTrail";

export type AboutRegion = {
  name: string;
  image: string;
  width: number;
  height: number;
};

export const COUNTRIES_STATEMENT: TextSegment[] = [
  {
    text: "The transition brought an international perspective to a career built in Indian hospitality, with responsibilities ",
  },
  {
    text: "spanning India, Nepal, Bhutan and Sri Lanka.",
    bold: true,
  },
];

export function CountriesBackdropGlow() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div className="absolute top-8 -left-10 size-56 rounded-full bg-white/80 blur-3xl" />
      <div className="absolute top-1/3 right-0 size-72 rounded-full bg-white blur-3xl" />
      <div className="absolute bottom-6 left-1/4 size-48 rounded-full bg-white/70 blur-3xl" />
      <div className="absolute right-[18%] bottom-16 size-40 rounded-full bg-white/90 blur-2xl" />
    </div>
  );
}

export function CountriesGrid({ regions }: { regions: AboutRegion[] }) {
  return (
    <ul className="mt-14 grid w-full grid-cols-2 items-end gap-x-6 gap-y-10 lg:mt-20 lg:grid-cols-4 lg:gap-x-10">
      {regions.map((region) => (
        <li
          key={region.name}
          data-country-card
          className="flex flex-col items-center will-change-transform"
        >
          <div data-country-float className="will-change-transform">
            <Image
              src={region.image}
              alt={region.name}
              width={region.width}
              height={region.height}
              className="h-[135px] w-auto max-w-full object-contain object-bottom sm:h-[175px] lg:h-[205px]"
              sizes="250px"
            />
          </div>
          <p className="mt-4 text-center font-[family-name:var(--font-fasthand)] text-[1.5rem] text-[#3a3a3a] sm:text-[1.65rem]">
            {region.name}
          </p>
        </li>
      ))}
    </ul>
  );
}

export function AboutCountriesSection({ regions }: { regions: AboutRegion[] }) {
  return (
    <section className="relative hidden flex-col items-center justify-center overflow-hidden bg-[#f4f4f4] px-6 py-24 lg:px-10 motion-reduce:flex">
      <CountriesBackdropGlow />
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center">
        <p className="mx-auto max-w-[50rem] text-center font-['Times_New_Roman',Times,serif] text-[clamp(1.35rem,2.4vw,1.95rem)] font-medium leading-[1.45] text-[#3a3a3a]">
          <SplitJumpText segments={COUNTRIES_STATEMENT} />
        </p>
        <CountriesGrid regions={regions} />
      </div>
    </section>
  );
}
