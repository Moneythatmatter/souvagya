import Image from "next/image";
import Link from "next/link";
import { ArrowLinkCTA } from "@/components/shared/ArrowLinkCTA";

const accent = "#cc5500";

const SIDE_STORIES = [
  {
    title: "Recognition",
    href: "/recognition",
    image:
      "/images/background-image/blogs/news-Images/07-Recognition-Service-Bell.webp",
    width: 1672,
    height: 941,
    alt: "Polished hotel service bell on a marble reception desk",
    imageClassName: "object-[70%_50%]",
  },
  {
    title: "Conversations",
    href: "/recognition",
    image:
      "/images/background-image/blogs/news-Images/08-Conversations-Hotel-Lounge.webp",
    width: 1536,
    height: 1024,
    alt: "Two armchairs beside a table with coffee and white hydrangeas in a hotel lounge",
    imageClassName: "object-center",
  },
] as const;

function RightArrow() {
  return (
    <svg
      viewBox="0 0 24 12"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-3 w-6 transition-transform duration-300 group-hover:translate-x-1.5"
      aria-hidden="true"
    >
      <path d="M1 6H22" />
      <path d="M17.5 1.5L22.5 6L17.5 10.5" />
    </svg>
  );
}

export function BlogsInTheNewsSection() {
  return (
    <div>
      <section className="relative overflow-hidden border-y border-[#e3e0dc] bg-[#f5f4f2] px-6 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 xl:px-16">
        <div className="mx-auto max-w-[1400px]">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:gap-5">
            <h2 className="font-['Times_New_Roman',Times,serif] text-[clamp(2rem,3.2vw,2.75rem)] leading-[1.08] font-normal tracking-[-0.015em] text-[#111]">
              In the news
            </h2>
            <p className="font-['Times_New_Roman',Times,serif] text-[clamp(1rem,1.3vw,1.15rem)] text-[#333] italic">
              Media coverage, recognition, and conversations from across the
              industry.
            </p>
          </div>

          <div className="mt-8 grid gap-10 sm:mt-10 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:gap-12">
            {/* Featured story */}
            <Link
              href="/recognition"
              className="group grid gap-6 sm:grid-cols-[minmax(0,1.85fr)_minmax(0,1fr)] sm:items-start lg:gap-7"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#e5e5e5] lg:aspect-[16/11]">
                <Image
                  src="/images/background-image/blogs/news-Images/06-Featured-Hotel-Veranda.webp"
                  alt="Colonnaded hotel veranda overlooking tropical palms"
                  width={1672}
                  height={941}
                  className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 60vw, 42vw"
                />
              </div>

              <div className="flex flex-col items-start pt-0.5 text-left">
                <p
                  className="font-['Times_New_Roman',Times,serif] text-[15px] italic sm:text-[16px]"
                  style={{ color: accent }}
                >
                  Interview
                </p>
                <span
                  className="mt-2 block h-[1.5px] w-10"
                  style={{ backgroundColor: accent }}
                  aria-hidden
                />
                <h3 className="mt-4 font-['Times_New_Roman',Times,serif] text-[clamp(1.85rem,2.7vw,2.55rem)] leading-[1.05] font-normal tracking-[-0.015em] text-[#111] transition-colors duration-300 group-hover:text-[#cc5500]">
                  Odisha&apos;s
                  <br />
                  Global
                  <br />
                  Hotelier
                </h3>
                <span className="mt-5 inline-flex text-[#111] transition-colors duration-300 group-hover:text-[#cc5500]">
                  <RightArrow />
                </span>
              </div>
            </Link>

            {/* Stacked side stories */}
            <div className="flex flex-col gap-6 sm:gap-5">
              {SIDE_STORIES.map((story) => (
                <Link
                  key={story.title}
                  href={story.href}
                  className="group grid grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] items-start gap-5 sm:gap-6"
                >
                  <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#e5e5e5]">
                    <Image
                      src={story.image}
                      alt={story.alt}
                      width={story.width}
                      height={story.height}
                      className={`h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] ${story.imageClassName}`}
                      sizes="(max-width: 1024px) 55vw, 24vw"
                    />
                  </div>

                  <div className="flex flex-col items-start pt-0.5 text-left">
                    <h3 className="font-['Times_New_Roman',Times,serif] text-[clamp(1.2rem,1.65vw,1.5rem)] leading-[1.15] font-normal tracking-[-0.01em] text-[#111] transition-colors duration-300 group-hover:text-[#cc5500]">
                      {story.title}
                    </h3>
                    <span
                      className="mt-2.5 block h-[1.5px] w-10"
                      style={{ backgroundColor: accent }}
                      aria-hidden
                    />
                    <span className="mt-4 inline-flex text-[#111] transition-colors duration-300 group-hover:text-[#cc5500]">
                      <RightArrow />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA strip below In the news */}
      <div className="bg-[#ebebeb] px-6 py-7 sm:px-8 sm:py-8 lg:px-12 xl:px-16">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-8 gap-y-3">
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
    </div>
  );
}
