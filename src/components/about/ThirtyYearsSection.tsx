import Image from "next/image";

export function ThirtyYearsSection() {
  return (
    <section
      className="relative isolate overflow-x-clip bg-[#cc5503] bg-cover bg-center bg-no-repeat text-white"
      style={{
        backgroundImage: "url('/images/background-image/about-orange-bg.png')",
      }}
    >
      {/* Seamless blend from the pinned orange ink stage directly above */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#cc5503]/90 to-transparent"
        aria-hidden
      />

      <div className="relative z-10 mx-auto max-w-[760px] px-6 pt-12 pb-16 text-center lg:pt-16 lg:pb-24">
        {/* Reduced-motion fallback header (animated header plays inside AboutGroundUpSection) */}
        <div className="mb-14 hidden flex-col items-center motion-reduce:flex">
          <div className="flex items-start justify-center gap-3 sm:gap-4">
            <span className="font-[family-name:var(--font-inter)] text-[clamp(4.25rem,14vw,150px)] font-semibold leading-none tracking-tight">
              30
            </span>
            <span className="mt-2 font-[family-name:var(--font-inter)] text-[clamp(1rem,3vw,2.25rem)] font-semibold tracking-[0.18em] sm:mt-3 sm:tracking-[0.22em]">
              YEARS
            </span>
          </div>
          <p className="mt-2 font-[family-name:var(--font-fasthand)] text-[clamp(1.85rem,6vw,3.5rem)] leading-none text-white/95">
            one defining chapter.
          </p>
          <Image
            src="/images/about-30-portrait.png"
            alt="Souvagya Mohapatra"
            width={529}
            height={794}
            className="mx-auto mt-10 h-auto w-[min(86vw,529px)] shadow-[0_12px_40px_rgba(0,0,0,0.28)]"
            sizes="529px"
          />
        </div>

        <div className="mx-auto max-w-3xl text-center text-white/95">
          <p className="text-[clamp(1.05rem,4.4vw,35px)] leading-[1.45] font-medium lg:relative lg:left-1/2 lg:w-max lg:max-w-[92vw] lg:-translate-x-1/2">
            Souvagya Mohapatra began his career with The Oberoi Group
            <br className="hidden lg:block" />
            before joining MAYFAIR Hotels &amp; Resorts in 1994. Over 26 years, he
            <br className="hidden lg:block" />
            rose to Executive Director, contributing to the group&apos;s growth from
            <br className="hidden lg:block" />
            a single property to twelve luxury hotels and resorts.
          </p>
          <p className="mt-16 text-[clamp(1.05rem,4.4vw,35px)] leading-[1.45] font-medium lg:relative lg:left-1/2 lg:mt-[15.75rem] lg:w-max lg:max-w-[92vw] lg:-translate-x-1/2">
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
        </div>

        <p className="mt-16 mb-10 text-center text-[clamp(1.35rem,6vw,50px)] leading-snug font-bold text-white lg:relative lg:left-1/2 lg:mt-[15.75rem] lg:w-max lg:max-w-[92vw] lg:-translate-x-1/2">
          Today, he serves as Managing Director
          <br />
          – South Asia at Atmosphere Core.
        </p>

        <Image
          src="/images/about-30-meeting.png"
          alt="Souvagya Mohapatra at a meeting"
          width={615}
          height={410}
          className="mx-auto mt-18 h-auto w-[min(100%,615px)] shadow-[0_10px_32px_rgba(0,0,0,0.28)]"
          sizes="615px"
        />
      </div>
    </section>
  );
}
