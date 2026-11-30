import Image from "next/image";

export function ThirtyYearsSection() {
  return (
    <section className="relative isolate overflow-hidden bg-[#cc5503] text-white">
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div className="absolute -top-24 right-0 size-[min(70vw,420px)] rounded-full bg-white/25 blur-3xl" />
        <div className="absolute top-1/3 -left-20 size-56 rounded-full bg-white/15 blur-3xl" />
        <div className="absolute right-[15%] bottom-32 size-40 rounded-full bg-white/20 blur-2xl" />
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 90% 15%, rgba(255,255,255,0.35), transparent 50%), radial-gradient(ellipse 70% 50% at 10% 85%, rgba(255,220,180,0.25), transparent 45%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[760px] px-6 py-16 text-center lg:py-24">
        <div className="flex items-start justify-center gap-3 sm:gap-4">
          <span className="font-[family-name:var(--font-inter)] text-[clamp(5.5rem,22vw,253.14px)] font-semibold leading-none tracking-tight">
            30
          </span>
          <span className="mt-3 font-[family-name:var(--font-inter)] text-[clamp(1.15rem,4.8vw,48.12px)] font-semibold tracking-[0.18em] sm:mt-5 sm:tracking-[0.22em]">
            YEARS
          </span>
        </div>

        <p className="mt-3 font-[family-name:var(--font-fasthand)] text-[clamp(2.25rem,8vw,73.34px)] leading-none text-white/95">
          one defining chapter.
        </p>

        <Image
          src="/images/about-30-portrait.png"
          alt="Souvagya Mohapatra"
          width={529}
          height={794}
          className="mx-auto mt-12 h-auto w-[min(86vw,529px)] shadow-[0_12px_40px_rgba(0,0,0,0.28)]"
          sizes="529px"
        />

        <div className="mx-auto mt-22 max-w-3xl text-center text-white/95">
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