import Image from "next/image";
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
        <div className="relative bg-[#ebebeb]">
          <Image
            src="/images/background-image/recognition/01-Hero-Left-Botanical-Service-Bell.png"
            alt=""
            width={1122}
            height={1402}
            priority
            className="pointer-events-none absolute top-[185px] -left-10 z-[1] h-auto w-[170px] object-contain opacity-50 select-none sm:top-[160px] sm:-left-4 sm:w-[270px] sm:opacity-85 lg:top-[115px] lg:left-[1%] lg:w-[clamp(280px,30vw,440px)] lg:opacity-100"
            sizes="(max-width: 640px) 170px, (max-width: 1024px) 270px, 30vw"
            aria-hidden
          />

          <Image
            src="/images/background-image/recognition/02-Hero-Right-Botanical-Cloche.png"
            alt=""
            width={1024}
            height={1536}
            priority
            className="pointer-events-none absolute top-[160px] -right-10 z-[1] h-auto w-[155px] object-contain opacity-50 select-none sm:top-[130px] sm:-right-4 sm:w-[245px] sm:opacity-85 lg:top-[84px] lg:right-[2.5%] lg:w-[clamp(250px,27vw,395px)] lg:opacity-100"
            sizes="(max-width: 640px) 155px, (max-width: 1024px) 245px, 27vw"
            aria-hidden
          />

          <section className="relative z-10 flex w-full flex-col items-center justify-center bg-transparent px-6 pt-6 pb-8 sm:pt-8 sm:pb-10 lg:px-10 lg:pt-8 lg:pb-10">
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
            stageClassName="z-[2] bg-transparent"
            frameClassName="relative aspect-[571/738] w-[min(86vw,calc(70svh*0.774),460px)] origin-center overflow-hidden will-change-transform motion-reduce:w-[min(86vw,calc(60svh*0.774),400px)]"
            imageClassName="object-contain object-top"
            topBiasRatio={0.36}
            refreshPriority={2}
          />
        </div>

        <RecognitionIntroSection />

        <RecognitionDoctoralInkSection />

        {/* Media */}
        <section className="relative overflow-hidden bg-white px-6 pt-16 pb-32 sm:pb-44 lg:px-10 lg:pt-24 lg:pb-56">
          <Image
            src="/images/background-image/recognition/05-Media-Press-Newspaper.png"
            alt=""
            width={2172}
            height={724}
            className="pointer-events-none absolute bottom-0 -left-14 z-0 h-auto w-[280px] object-contain opacity-90 mix-blend-multiply select-none sm:-left-20 sm:w-[440px] sm:opacity-100 lg:-left-[9%] lg:w-[clamp(440px,46vw,660px)]"
            sizes="(max-width: 640px) 280px, (max-width: 1024px) 440px, 46vw"
            aria-hidden
          />

          <Image
            src="/images/background-image/recognition/06-Media-Notebook-Microphone.png"
            alt=""
            width={1983}
            height={793}
            className="pointer-events-none absolute -right-10 bottom-0 z-0 h-auto w-[290px] object-contain opacity-90 mix-blend-multiply select-none sm:-right-12 sm:w-[460px] sm:opacity-100 lg:-right-[5.5%] lg:w-[clamp(460px,48vw,700px)]"
            sizes="(max-width: 640px) 290px, (max-width: 1024px) 460px, 48vw"
            aria-hidden
          />

          <div className="relative z-10">
            <h2 className="text-center text-2xl font-semibold tracking-tight text-[#111] sm:text-3xl">
              In conversation with the industry.
            </h2>
            <div className="mt-10">
              <MediaStoriesGrid />
            </div>
          </div>
        </section>

        <div className="relative overflow-x-clip bg-[#fcfaf9]">
          <JourneyClosingSection
            variant="about"
            className="relative z-10 min-h-0! bg-transparent! pt-16! pb-0! sm:min-h-0! lg:pt-24! lg:pb-0!"
          />

          <Image
            src="/images/background-image/Footer-3.png"
            alt=""
            width={1774}
            height={887}
            className="pointer-events-none relative z-0 -mt-20 h-auto w-full object-cover object-bottom opacity-100 select-none [mask-image:linear-gradient(to_bottom,transparent_0%,#000_20%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_20%)] sm:-mt-32 lg:-mt-48 xl:-mt-60"
            sizes="100vw"
            aria-hidden
          />
        </div>
      </main>

      <SiteFooter
        mutedClassName="text-[#777]"
        className="border-t border-[#ece7e4] bg-[#fcfaf9]"
      />
    </div>
  );
}
