import { Navbar } from "@/components/home/Navbar";
import { MediaStoriesGrid } from "@/components/recognition/MediaStoriesGrid";
import { RecognitionDoctoralInkSection } from "@/components/recognition/RecognitionDoctoralInkSection";
import { RecognitionIntroSection } from "@/components/recognition/RecognitionIntroSection";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { ExpandingHeroPhoto } from "@/components/shared/ExpandingHeroPhoto";
import { JourneyClosingSection } from "@/components/shared/JourneyClosingSection";
import { MeltyText } from "@/components/shared/MeltyText";
import { SiteFooter } from "@/components/shared/SiteFooter";

const accent = "#cc5500";

export function RecognitionMediaPage() {
  return (
    <div className="overflow-x-clip text-[#222]">
      <Navbar backgroundClassName="bg-[#ebebeb]" />

      <main>
        {/* Hero */}
        <section className="relative flex w-full flex-col items-center justify-center overflow-hidden bg-[#ebebeb] px-6 pt-6 pb-8 sm:pt-8 sm:pb-10 lg:px-10 lg:pt-8 lg:pb-10">
          <div className="mx-auto flex w-full max-w-[1400px] flex-col items-center text-center">
            <p
              className="pointer-events-none mt-4 mb-3 -rotate-[6deg] font-[family-name:var(--font-fasthand)] text-[clamp(2.25rem,4vw,3.5rem)] leading-none text-[#a3a3a3] opacity-60 sm:mt-6 sm:mb-5"
              aria-hidden
            >
              <CalligraphySignature
                text="moments"
                align="center"
                trigger="mount"
                delay={0.15}
              />
            </p>
            <MeltyText
              as="h1"
              className="text-center font-[family-name:var(--font-inter)] text-[clamp(1.75rem,5.5vw,77px)] font-semibold tracking-[-0.023em] text-[#111]"
              lineClassName="leading-[0.96] whitespace-nowrap"
              initialScaleX={1}
              initialScaleY={1.12}
              text={[
                ["Some ", { text: "moments", style: { color: accent } }],
                "become part of",
                "the story forever.",
              ]}
            />
          </div>
        </section>

        <ExpandingHeroPhoto
          src="/images/recognition-hero.png"
          alt="Dr. Souvagya Mohapatra receiving an award on stage"
          frameClassName="relative aspect-[571/738] w-[min(86vw,calc(70svh*0.774),460px)] origin-center overflow-hidden will-change-transform motion-reduce:w-[min(86vw,calc(60svh*0.774),400px)]"
          imageClassName="object-contain object-top"
          topBiasRatio={0.36}
          refreshPriority={2}
        />

        <RecognitionIntroSection />

        <RecognitionDoctoralInkSection />

        {/* Media */}
        <section className="bg-white px-6 py-16 lg:px-10 lg:py-24">
          <h2 className="text-center text-2xl font-semibold tracking-tight text-[#111] sm:text-3xl">
            In conversation with the industry.
          </h2>
          <div className="mt-10">
            <MediaStoriesGrid />
          </div>
        </section>

        <JourneyClosingSection variant="about" />
      </main>

      <SiteFooter />
    </div>
  );
}
