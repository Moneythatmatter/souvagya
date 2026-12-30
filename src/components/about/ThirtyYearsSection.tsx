import Image from "next/image";

export function ThirtyYearsSection() {
  return (
    <section
      className="relative isolate hidden overflow-x-clip bg-[#cc5503] bg-[url('/images/background-image/about-orange-bg-mobile.webp')] sm:bg-[url('/images/background-image/about-orange-bg.webp')] bg-cover bg-center bg-no-repeat text-white motion-reduce:block"
    >
      <div className="relative z-10 mx-auto max-w-[760px] px-6 py-16 text-center lg:py-24">
        {/* Reduced-motion fallback (normal motion animates inside AboutGroundUpSection) */}
        <div className="flex flex-col items-center">
          <p className="whitespace-nowrap font-[family-name:var(--font-inter)] text-[clamp(3.75rem,16.5vw,4.35rem)] font-semibold leading-none tracking-tight text-white sm:text-[clamp(3.25rem,8.5vw,118px)]">
            <span className="relative inline-block">
              30
              <sup className="pointer-events-none absolute -top-[0.22em] left-full ml-[0.03em] text-[0.4em] font-semibold leading-none">
                +
              </sup>
            </span>
            <span className="ml-[0.38em]">Years</span>
          </p>
          <p className="mt-3 font-[family-name:var(--font-fasthand)] text-[2.35rem] leading-none text-white/95 sm:text-[clamp(1.75rem,5.2vw,3.15rem)]">
            one defining chapter.
          </p>
          <Image
            src="/images/about-30-portrait.webp"
            alt="Souvagya Mohapatra"
            width={529}
            height={794}
            className="mx-auto mt-12 h-auto w-[min(86vw,529px)] shadow-[0_12px_40px_rgba(0,0,0,0.28)]"
            sizes="529px"
          />
          <p className="mt-14 font-['Times_New_Roman',Times,serif] text-[1.45rem] leading-[1.4] font-medium text-white/95 sm:text-[clamp(1.05rem,4.4vw,35px)] sm:leading-[1.45] lg:relative lg:left-1/2 lg:w-max lg:max-w-[92vw] lg:-translate-x-1/2">
            Dr. Souvagya Mohapatra began his career with The Oberoi Group
            <br className="hidden lg:block" />
            before joining MAYFAIR Hotels &amp; Resorts in 1994. Over 26 years, he
            <br className="hidden lg:block" />
            rose to Executive Director, contributing to the group&apos;s growth from
            <br className="hidden lg:block" />
            a single property to twelve luxury hotels and resorts.
          </p>
          <p className="mt-16 font-['Times_New_Roman',Times,serif] text-[1.45rem] leading-[1.4] font-medium text-white/95 sm:text-[clamp(1.05rem,4.4vw,35px)] sm:leading-[1.45] lg:relative lg:left-1/2 lg:mt-24 lg:w-max lg:max-w-[92vw] lg:-translate-x-1/2">
            In 2021, he began a new chapter as Managing Director – South Asia at
            <br className="hidden lg:block" />
            Atmosphere Hotels &amp; Resorts, leading its expansion across India,
            <br className="hidden lg:block" />
            Nepal, Bhutan, and Sri Lanka. Today, he continues to shape the region&apos;s
            <br className="hidden lg:block" />
            luxury hospitality landscape through strategic growth, partnerships,
            <br className="hidden lg:block" />
            and new opportunities.
          </p>
          <p className="mt-16 text-center text-[clamp(1.35rem,6vw,50px)] leading-snug font-bold text-white lg:relative lg:left-1/2 lg:mt-24 lg:w-max lg:max-w-[92vw] lg:-translate-x-1/2">
            Today, he serves as Managing Director
            <br />
            – South Asia at Atmosphere Core.
          </p>
          <Image
            src="/images/about-30-meeting.webp"
            alt="Souvagya Mohapatra at a meeting"
            width={615}
            height={410}
            className="mx-auto mt-14 h-auto w-[min(100%,615px)]"
            sizes="615px"
          />
        </div>
      </div>
    </section>
  );
}
