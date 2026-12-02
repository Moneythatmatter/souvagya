import Link from "next/link";
import { HotelKeyTag } from "@/components/home/HotelKeyTag";
import { Navbar } from "@/components/home/Navbar";
import { ArrowLinkCTA } from "@/components/shared/ArrowLinkCTA";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { JourneyClosingSection } from "@/components/shared/JourneyClosingSection";
import { SiteFooter } from "@/components/shared/SiteFooter";

const accent = "#cc5500";
const paperBg = "bg-[#ebebeb]";

export function BlogsPage() {
  return (
    <div className="overflow-x-hidden bg-white text-[#222]">
      <Navbar />

      <main>
        {/* Hero */}
        <section className={`${paperBg} relative overflow-hidden px-6 pt-14 pb-16 lg:px-10 lg:pt-20 lg:pb-24`}>
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute -top-16 right-12 size-64 rounded-full bg-white/75 blur-3xl" />
            <div className="absolute bottom-6 left-10 size-52 rounded-full bg-white/60 blur-3xl" />
          </div>

          <div className="relative mx-auto grid max-w-[1240px] items-end gap-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-14">
            <div className="relative max-w-4xl">
              <p
                className="pointer-events-none mb-2 font-[family-name:var(--font-fasthand)] text-[clamp(2.75rem,5vw,4.25rem)] leading-none text-[#c8c8c8] opacity-35"
                aria-hidden
              >
                <CalligraphySignature
                  text="perspectives"
                  trigger="mount"
                  delay={0.15}
                />
              </p>
              <h1 className="font-[family-name:var(--font-inter)] text-[clamp(2.5rem,5.5vw,5rem)] font-semibold leading-[1.03] tracking-[-0.023em] text-[#111]">
                <span className="block">
                  Reflections on{" "}
                  <span style={{ color: accent }}>hospitality,</span>
                </span>
                <span className="block">
                  leadership &amp;{" "}
                  <span style={{ color: accent }}>people.</span>
                </span>
              </h1>
              <p className="mt-6 max-w-[38rem] font-[family-name:var(--font-open-sans)] text-[19px] leading-[1.55] text-[#555] sm:text-[21px]">
                Notes, essays, and observations drawn from more than three
                decades across hotel operations, regional growth, and
                destination building.
              </p>
            </div>

            <div className="hidden lg:flex lg:items-end lg:justify-end lg:pb-2">
              <HotelKeyTag className="h-[9.5rem] w-auto !mix-blend-normal opacity-95" />
            </div>
          </div>
        </section>

        {/* Empty State */}
        <section className="border-t border-[#efefef] bg-white px-6 py-20 lg:px-10 lg:py-28">
          <div className="mx-auto max-w-4xl">
            <div className="relative overflow-hidden rounded-2xl border border-[#e8e8e8] bg-[#f8f8f8] px-6 py-16 text-center sm:px-12 lg:py-20">
              <p
                className="pointer-events-none font-[family-name:var(--font-fasthand)] text-[clamp(2.5rem,6vw,4rem)] leading-none text-[#c8c8c8] opacity-35"
                aria-hidden
              >
                <CalligraphySignature text="coming soon" align="center" />
              </p>

              <p
                className="mt-4 text-[11px] font-medium tracking-[0.2em] uppercase sm:text-[12px]"
                style={{ color: accent }}
              >
                Journal &amp; Articles
              </p>

              <h2 className="mt-4 text-[clamp(1.85rem,3.6vw,2.75rem)] font-semibold leading-[1.15] tracking-tight text-[#111]">
                New stories are on the way.
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-[17px] leading-[1.65] text-[#666] sm:text-[18px]">
                No articles have been published here yet. Reflections on
                hospitality leadership, destinations across South Asia, and
                industry milestones will be shared here soon.
              </p>

              <div className="mt-10 flex flex-wrap items-center justify-center gap-8">
                <Link
                  href="/my-journey"
                  className="inline-flex items-center gap-1.5 border-b border-[#bdbdbd] pb-0.5 text-[16px] font-medium text-[#333] transition-colors hover:border-[#cc5500] hover:text-[#cc5500]"
                >
                  Explore My Journey
                  <span aria-hidden className="text-[12px]">
                    ↗
                  </span>
                </Link>
                <ArrowLinkCTA
                  href="/contact"
                  label="Let's connect"
                  className="inline-flex text-[16px] font-medium"
                />
              </div>
            </div>
          </div>
        </section>

        <JourneyClosingSection
          lineOne="More ideas to share."
          lineTwo="More stories ahead."
          className="border-t border-[#efefef]"
        />
      </main>

      <SiteFooter />
    </div>
  );
}
