import Image from "next/image";
import { BlogsComingSoonSection } from "@/components/blogs/BlogsComingSoonSection";
import { BlogsInTheNewsSection } from "@/components/blogs/BlogsInTheNewsSection";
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
        <section className="relative overflow-hidden bg-[#ebebeb] px-6 pt-8 pb-0 sm:px-8 sm:pt-12 lg:flex lg:min-h-[calc(100svh-5rem)] lg:items-center lg:px-12 lg:pt-10 lg:pb-14 xl:px-16">
          {/* Desktop full-bleed coastal veranda illustration */}
          <Image
            src="/images/background-image/blogs/Illustrations/01-Hero-Journal-Veranda-Coast.png"
            alt=""
            width={1536}
            height={1024}
            priority
            className="pointer-events-none absolute right-[-2%] bottom-0 z-0 hidden h-auto w-[62%] max-w-[980px] object-contain object-bottom mix-blend-multiply select-none [mask-image:linear-gradient(to_right,transparent_0%,#000_10%)] [-webkit-mask-image:linear-gradient(to_right,transparent_0%,#000_10%)] lg:block xl:w-[60%]"
            sizes="(max-width: 1024px) 100vw, 62vw"
            aria-hidden
          />

          <div className="relative z-10 mx-auto w-full max-w-[1400px]">
            <div className="flex max-w-[38rem] flex-col items-start text-left">
              <div
                className="pointer-events-none mb-4 inline-flex -rotate-[3deg] flex-col items-start text-[#c8c8c8] sm:mb-5"
                aria-hidden
              >
                <p className="font-[family-name:var(--font-fasthand)] text-[clamp(2rem,3.6vw,3.1rem)] leading-none">
                  <CalligraphySignature
                    text="perspectives"
                    align="left"
                    trigger="mount"
                    delay={0.15}
                  />
                </p>
                <svg
                  viewBox="0 0 180 14"
                  fill="none"
                  className="-mt-1 ml-6 h-3 w-[clamp(6.5rem,11vw,9.5rem)] text-[#c8c8c8] opacity-80"
                  aria-hidden
                >
                  <path
                    d="M2 10C48 2 118 2 178 6"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>

              <MeltyText
                as="h1"
                className="text-left font-['Times_New_Roman',Times,serif] text-[clamp(2.4rem,5.4vw,4.9rem)] font-bold tracking-[-0.02em] text-[#111]"
                lineClassName="leading-[0.98] whitespace-nowrap"
                initialScaleX={1}
                initialScaleY={1.12}
                text={[
                  "Reflections on",
                  [{ text: "hospitality,", style: { color: accent } }],
                  "leadership & people.",
                ]}
              />

              <p className="hero-copy-rise mt-5 max-w-[29rem] font-[family-name:var(--font-open-sans)] text-[clamp(1rem,1.35vw,1.25rem)] leading-[1.45] text-[#2b2b2b] sm:mt-6">
                Notes, essays, and observations drawn from more than three
                decades across hotel operations, regional growth, and
                destination building.
              </p>
            </div>
          </div>

          {/* Mobile & tablet coastal veranda illustration */}
          <Image
            src="/images/background-image/blogs/Illustrations/01-Hero-Journal-Veranda-Coast.png"
            alt=""
            width={1536}
            height={1024}
            priority
            className="pointer-events-none relative z-0 -mx-6 mt-6 h-auto w-[calc(100%+3rem)] max-w-none object-contain object-bottom mix-blend-multiply select-none sm:-mx-8 sm:mt-8 sm:w-[calc(100%+4rem)] lg:hidden"
            sizes="100vw"
            aria-hidden
          />
        </section>

        <BlogsComingSoonSection />

        <BlogsInTheNewsSection />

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
