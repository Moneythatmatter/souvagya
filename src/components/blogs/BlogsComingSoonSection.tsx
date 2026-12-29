import Image from "next/image";
import { ArrowLinkCTA } from "@/components/shared/ArrowLinkCTA";

const accent = "#cc5500";

const PLANNED_ARTICLES = [
  {
    number: "01",
    image:
      "/images/background-image/blogs/Illustrations/03-People-Behind-Hospitality.webp",
    width: 1774,
    height: 887,
    alt: "Hand ringing a classic hotel service bell beside a potted flower",
    title: "The people behind hospitality",
    description:
      "Stories, lessons, and reflections on the people who make hospitality meaningful.",
  },
  {
    number: "02",
    image:
      "/images/background-image/blogs/Illustrations/04-Building-Destinations.webp",
    width: 1774,
    height: 887,
    alt: "Coastal resort veranda overlooking waves and distant temple shoreline",
    title: "Building destinations with purpose",
    description:
      "Thoughts on creating places that deliver lasting value for people, communities, and the region.",
  },
  {
    number: "03",
    image:
      "/images/background-image/blogs/Illustrations/05-Leadership-Across-Borders.webp",
    width: 1752,
    height: 897,
    alt: "Montage of Himalayan peaks, heritage architecture, and coastal gateway across South Asia",
    title: "Leadership across borders",
    description:
      "Reflections on learning, collaboration, and hospitality opportunities across South Asia.",
  },
] as const;

export function BlogsComingSoonSection() {
  return (
    <div>
      {/* Journal & Articles announcement banner */}
      <section className="relative overflow-hidden border-y border-[#e3e0dc] bg-[#f5f4f2] px-6 py-12 sm:px-8 sm:py-14 lg:px-12 lg:py-16 xl:px-16">
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-8 md:grid-cols-[minmax(0,1.25fr)_minmax(0,0.9fr)] lg:gap-12">
          <div className="relative z-10 flex flex-col items-start text-left">
            <p
              className="text-[11px] font-semibold tracking-[0.2em] uppercase sm:text-[12px]"
              style={{ color: accent }}
            >
              Journal &amp; Articles
            </p>

            <h2 className="mt-3 font-['Times_New_Roman',Times,serif] text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] font-normal tracking-[-0.015em] text-[#111]">
              New stories are on the way.
            </h2>

            <p className="mt-3 font-[family-name:var(--font-open-sans)] text-[clamp(1rem,1.35vw,1.2rem)] leading-[1.5] text-[#2b2b2b]">
              No articles have been published here yet.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 sm:mt-7">
              <ArrowLinkCTA
                href="/my-journey"
                label="Explore My Journey"
                variant="accent"
                className="w-auto! justify-start! pb-1!"
              />
              <ArrowLinkCTA
                href="/contact"
                label="Let's connect"
                variant="accent"
                className="w-auto! justify-start! pb-1!"
              />
            </div>
          </div>

          <div className="relative flex justify-center md:justify-end">
            <Image
              src="/images/background-image/blogs/Illustrations/02-Journal-Stack-Orange-Bookmark.webp"
              alt=""
              width={1774}
              height={887}
              className="pointer-events-none h-auto w-full max-w-[420px] object-contain mix-blend-multiply select-none lg:max-w-[520px] xl:max-w-[560px]"
              sizes="(max-width: 768px) 100vw, 42vw"
              aria-hidden
            />
          </div>
        </div>
      </section>

      {/* Planned articles grid */}
      <section className="relative overflow-hidden bg-[#ebebeb] px-6 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-5">
            <h2 className="font-['Times_New_Roman',Times,serif] text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.08] font-normal tracking-[-0.015em] text-[#111]">
              From the journal
            </h2>
            <p className="font-['Times_New_Roman',Times,serif] text-[clamp(1rem,1.3vw,1.15rem)] text-[#333] italic">
              Planned pieces and themes I&apos;ll be exploring here.
            </p>
          </div>

          <div className="mt-8 grid gap-10 sm:mt-10 md:grid-cols-3 md:gap-8 lg:gap-10">
            {PLANNED_ARTICLES.map((article) => (
              <article key={article.number} className="flex flex-col">
                <div className="mb-2 flex items-baseline justify-between gap-4">
                  <span
                    className="font-['Times_New_Roman',Times,serif] text-[clamp(1.25rem,1.8vw,1.5rem)] leading-none font-semibold"
                    style={{ color: accent }}
                  >
                    {article.number}
                  </span>
                  <span className="text-[11px] font-semibold tracking-[0.14em] text-[#444] uppercase">
                    Coming Soon
                  </span>
                </div>

                <div className="relative aspect-[2/1] w-full overflow-hidden">
                  <Image
                    src={article.image}
                    alt={article.alt}
                    width={article.width}
                    height={article.height}
                    className="h-full w-full object-contain mix-blend-multiply select-none"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <h3 className="mt-4 font-['Times_New_Roman',Times,serif] text-[clamp(1.45rem,2vw,1.85rem)] leading-[1.12] font-bold tracking-[-0.01em] text-[#111]">
                  {article.title}
                </h3>

                <p className="mt-2.5 font-[family-name:var(--font-open-sans)] text-[15px] leading-[1.45] text-[#333] sm:text-[16px]">
                  {article.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
