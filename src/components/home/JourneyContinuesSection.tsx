import Image from "next/image";
import Link from "next/link";

const accent = "#cc5500";
const linkedInUrl = "https://www.linkedin.com/";

export function JourneyContinuesSection() {
  return (
    <section id="connect" className="border-t border-[#f0f0f0] bg-white">
      <div className="relative mx-auto max-w-6xl overflow-hidden px-6 pt-20 pb-10 text-center sm:px-8 lg:pt-28 lg:pb-14">
        <div className="relative z-10 mx-auto w-fit max-w-full">
          <Image
            src="/images/hotel-keycard.png"
            alt=""
            width={120}
            height={120}
            className="absolute bottom-[0.15em] left-0 h-16 w-auto -translate-x-[78%] -rotate-[8deg] object-contain sm:h-[4.75rem] sm:-translate-x-[82%]"
            aria-hidden
          />
          <div className="text-left">
            <p className="font-[family-name:var(--font-fasthand)] text-[clamp(2.75rem,8vw,4.75rem)] leading-[1.05] text-[#1a1a1a]">
              More places to shape.
            </p>
            <p className="mt-1 font-[family-name:var(--font-fasthand)] text-[clamp(2.75rem,8vw,4.75rem)] leading-[1.05] text-[#1a1a1a]">
              More stories ahead.
            </p>
          </div>
        </div>

        <div className="relative z-10 mx-auto mt-14 max-w-[15rem] sm:mt-16">
          <Link
            href={linkedInUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 text-[15px] font-medium tracking-[0.02em] transition-opacity hover:opacity-80"
            style={{ color: accent }}
          >
            Find Souvagya on LinkedIn
            <span className="text-lg leading-none" aria-hidden>
              ↗
            </span>
          </Link>
          <div className="mt-3 h-px w-full bg-[#d8d8d8]" aria-hidden />
        </div>

        <div className="mx-auto mt-6 flex justify-center px-4 pt-10 pb-14 sm:pt-[3.5rem]">
          <p
            className="pointer-events-none w-fit max-w-[min(94vw,34rem)] -rotate-[6deg] font-[family-name:var(--font-fasthand)] text-[clamp(2.5rem,10vw,4.25rem)] leading-[0.92] text-[#ededed] opacity-35 select-none"
            aria-hidden
          >
            the journey continues...
          </p>
        </div>
      </div>

      <footer className="border-t border-[#ebebeb] bg-white px-4 py-5 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 text-[10px] font-medium tracking-[0.14em] text-[#bbb] uppercase sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:text-[11px]">
          <span>Souvagya Mohapatra</span>
          <span className="hidden text-center sm:block">
            Hospitality. Leadership. Tourism.
          </span>
          <Link
            href="#home"
            className="text-center transition-colors hover:text-[#999] sm:text-left"
          >
            Back to the beginning ↑
          </Link>
          <span className="text-center sm:text-right">© 2026</span>
        </div>
      </footer>
    </section>
  );
}