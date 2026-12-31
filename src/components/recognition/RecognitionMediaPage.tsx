import Image from "next/image";
import { BlogsMediaSection } from "@/components/blogs/BlogsMediaSection";
import { Navbar } from "@/components/home/Navbar";
import { StoryPortraitReveal } from "@/components/home/StoryPortraitReveal";
import { MediaStoriesGrid } from "@/components/recognition/MediaStoriesGrid";
import { RecognitionDoctoralInkSection } from "@/components/recognition/RecognitionDoctoralInkSection";
import { RecognitionHeroEyebrow } from "@/components/recognition/RecognitionHeroEyebrow";
import { MeltyText } from "@/components/shared/MeltyText";
import { PageFooter } from "@/components/shared/PageFooter";

const accent = "#cc5500";

export function RecognitionMediaPage() {
  return (
    <div className="overflow-x-clip text-[#222]">
      <Navbar backgroundClassName="bg-[#ebebeb]" />

      <main>
        {/* Hero */}
        <div className="relative bg-[#ebebeb]">
          <Image
            src="/images/background-image/recognition/01-Hero-Left-Botanical-Service-Bell.webp"
            alt=""
            width={1122}
            height={1402}
            priority
            className="pointer-events-none absolute top-[185px] -left-10 z-[1] h-auto w-[170px] object-contain opacity-50 select-none sm:top-[160px] sm:-left-4 sm:w-[270px] sm:opacity-85 lg:top-[115px] lg:left-[1%] lg:w-[clamp(280px,30vw,440px)] lg:opacity-100"
            sizes="(max-width: 640px) 170px, (max-width: 1024px) 270px, 30vw"
            aria-hidden
          />

          <Image
            src="/images/background-image/recognition/02-Hero-Right-Botanical-Cloche.webp"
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
              <div className="mt-4 sm:mt-6">
                <RecognitionHeroEyebrow />
              </div>
              <MeltyText
                as="h1"
                className="text-center font-[family-name:var(--font-inter)] text-[clamp(1.75rem,5.5vw,77px)] font-normal tracking-[-0.023em] text-[#111]"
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

          <section className="relative z-[2] flex justify-center bg-transparent px-4 pt-4 pb-10 sm:px-6 lg:px-10 lg:pt-6 lg:pb-14">
            <StoryPortraitReveal className="flex w-full justify-center">
              <div className="relative aspect-[4/3] w-[min(92vw,calc(58svh*1.333),720px)] overflow-hidden">
                <Image
                  src="/images/recognition/hero.webp"
                  alt="Dr. Souvagya Mohapatra receiving an award on stage"
                  fill
                  priority
                  className="object-cover object-center"
                  sizes="(max-width: 640px) 92vw, 720px"
                />
              </div>
            </StoryPortraitReveal>
          </section>
        </div>

        <RecognitionDoctoralInkSection />

        {/* Media */}
        {/* commented out for now, needs to be redesigned  */}
        {/* <section className="relative overflow-hidden bg-white px-6 pt-16 pb-32 sm:pb-44 lg:px-10 lg:pt-24 lg:pb-56">
          <Image
            src="/images/background-image/recognition/05-Media-Press-Newspaper.webp"
            alt=""
            width={2172}
            height={724}
            className="pointer-events-none absolute bottom-0 -left-14 z-0 h-auto w-[280px] object-contain opacity-90 mix-blend-multiply select-none sm:-left-20 sm:w-[440px] sm:opacity-100 lg:-left-[9%] lg:w-[clamp(440px,46vw,660px)]"
            sizes="(max-width: 640px) 280px, (max-width: 1024px) 440px, 46vw"
            aria-hidden
          />

          <Image
            src="/images/background-image/recognition/06-Media-Notebook-Microphone.webp"
            alt=""
            width={1983}
            height={793}
            className="pointer-events-none absolute -right-10 bottom-0 z-0 h-auto w-[290px] object-contain opacity-90 mix-blend-multiply select-none sm:-right-12 sm:w-[460px] sm:opacity-100 lg:-right-[5.5%] lg:w-[clamp(460px,48vw,700px)]"
            sizes="(max-width: 640px) 290px, (max-width: 1024px) 460px, 48vw"
            aria-hidden
          />

          <div className="relative z-10">
            <h2 className="text-center text-2xl font-normal tracking-tight text-[#111] sm:text-3xl">
              In conversation with the industry.
            </h2>
            <div className="mt-10">
              <MediaStoriesGrid />
            </div>
          </div>
        </section> */}

        <BlogsMediaSection />

      </main>

      <PageFooter />
    </div>
  );
}
