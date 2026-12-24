import { BlogsComingSoonSection } from "@/components/blogs/BlogsComingSoonSection";
import { HotelKeyTag } from "@/components/home/HotelKeyTag";
import { Navbar } from "@/components/home/Navbar";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { MeltyText } from "@/components/shared/MeltyText";
import { PageFooter } from "@/components/shared/PageFooter";

const accent = "#cc5500";

export function BlogsPage() {
  return (
    <div className="overflow-x-clip bg-white text-[#222]">
      <Navbar backgroundClassName="bg-[#ebebeb]" />

      <main>
        {/* Hero */}
        <section className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#ebebeb] px-6 pt-8 pb-12 sm:pt-10 sm:pb-16 lg:px-10 lg:pt-10 lg:pb-20">
          <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center text-center">
            <p
              className="pointer-events-none mt-4 mb-3 -rotate-[6deg] font-[family-name:var(--font-fasthand)] text-[clamp(2.25rem,4vw,3.5rem)] leading-none text-[#a3a3a3] opacity-60 sm:mt-6 sm:mb-5"
              aria-hidden
            >
              <CalligraphySignature
                text="perspectives"
                align="center"
                trigger="mount"
                delay={0.15}
              />
            </p>
            <MeltyText
              as="h1"
              className="text-center font-[family-name:var(--font-inter)] text-[clamp(1.65rem,5.4vw,77px)] font-semibold tracking-[-0.023em] text-[#111]"
              lineClassName="leading-[0.96] whitespace-nowrap"
              initialScaleX={1}
              initialScaleY={1.12}
              text={[
                ["Reflections on ", { text: "hospitality,", style: { color: accent } }],
                ["leadership & ", { text: "people.", style: { color: accent } }],
              ]}
            />
            <div className="hero-portrait-rise mt-8 flex justify-center sm:mt-10">
              <HotelKeyTag className="h-[8.5rem] w-auto !mix-blend-normal sm:h-[9.5rem]" />
            </div>
          </div>
        </section>

        <BlogsComingSoonSection />

      </main>

      <PageFooter
        lineOne="More ideas to share."
        lineTwo="More stories ahead."
        showBackgroundImage={false}
        wrapperClassName="bg-white"
        closingClassName="border-t border-[#efefef]"
        mutedClassName="text-[#c4c4c4]"
        footerClassName="border-t border-[#ebebeb] bg-white"
      />
    </div>
  );
}
