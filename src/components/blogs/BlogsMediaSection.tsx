"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { MeltyText } from "@/components/shared/MeltyText";

const accent = "#9e491c";

const filters = [
  "All stories",
  "Interviews",
  "Recognition",
  "Perspectives",
  "Blogs",
] as const;

type Filter = (typeof filters)[number];

type FeaturedStory = {
  eyebrow: string;
  type: string;
  outlet: string;
  year: string;
  title: string;
  excerpt: string;
  ctaLabel: string;
  href: string;
  image: string;
  imageAlt: string;
};

type RecognitionCard = {
  id: string;
  eyebrow: string;
  title: string;
  ctaLabel: string;
  href: string;
  image: string;
  imageAlt: string;
  imagePosition?: string;
};

// Placeholder links and editorial assets — replace once final links/content are provided.
const featuredStory: FeaturedStory = {
  eyebrow: "Featured Story",
  type: "Interview",
  outlet: "Interview Times",
  year: "2023",
  title: "Odisha’s Global Hotelier",
  excerpt:
    "A profile of his career progression and leadership across South Asia.",
  ctaLabel: "Read story",
  href: "https://interviewtimes.net/managing-director-india-nepal-bhutan-sri-lanka-atmosphere-core/",
  image: "/images/blogs-featured-colonnade.jpg",
  imageAlt:
    "Black-and-white view of a grand heritage hotel colonnade veranda lounge",
};

const recognitionItems: RecognitionCard[] = [
  {
    id: "honorary-doctorate",
    eyebrow: "Recognition",
    title: "Honorary Doctorate",
    ctaLabel: "View recognition",
    href: "https://www.prameyanews.com/odisha-hospitality-icon-souvagya-mohapatra-honored-with-phd-for-tourism-contributions",
    image: "/images/blogs-recognition-doctorate-ceremony.jpg",
    imageAlt:
      "Dr. Souvagya Mohapatra receiving the Honorary Doctorate citation on stage",
    imagePosition: "object-[50%_18%]",
  },
  {
    id: "hotelier-india-power-list-2023",
    eyebrow: "Recognition",
    title: "Hotelier India Power List 2023",
    ctaLabel: "View recognition",
    href: "https://www.hotelierindia.com/lists/power-list-2023-souvagya-mohapatra",
    image: "/images/blogs-recognition-power-list.png",
    imageAlt: "Dr. Souvagya Mohapatra — Hotelier India Power List 2023",
    imagePosition: "object-[50%_15%]",
  },
];

const perspectivesPlaceholder = {
  eyebrow: "Perspectives",
  title: "Coming soon",
};

const blogsPlaceholder = {
  eyebrow: "Blogs",
  title: "Coming Soon",
};

function FeaturedCard({ story }: { story: FeaturedStory }) {
  const isExternal = /^https?:\/\//.test(story.href);

  return (
    <Link
      href={story.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[10px] border border-[#e8e5de] bg-[#fbfbfa] transition-colors hover:border-[#d5cfc4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9e491c]/55 focus-visible:ring-offset-2"
    >
      <div className="p-6 sm:p-8 lg:px-9 lg:pt-8 lg:pb-6">
        <p
          className="text-[11px] font-semibold tracking-[0.13em] uppercase"
          style={{ color: accent }}
        >
          {story.eyebrow}
        </p>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 text-[11px] font-medium tracking-[0.1em] uppercase">
          <p className="flex items-center gap-2 text-[#5a554f]">
            <span style={{ color: accent }}>{story.type}</span>
            <span aria-hidden className="text-[#b5b0a6]">
              ·
            </span>
            <span>{story.outlet}</span>
          </p>
          <span className="text-[12px] tracking-normal text-[#4f4b46] tabular-nums">
            {story.year}
          </span>
        </div>

        <h3
          data-gsap-reveal
          className="mt-3 font-['Times_New_Roman',Times,serif] text-[clamp(1.9rem,3.1vw,2.65rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#1c1a17]"
        >
          {story.title}
        </h3>

        <p
          className="mt-3 max-w-[27rem] font-['Times_New_Roman',Times,serif] text-[16px] leading-[1.52] text-[#35322e] sm:text-[17px]"
        >
          {story.excerpt}
        </p>

        <span
          className="mt-4 inline-flex items-center gap-1 text-[14px] font-semibold text-[#9e491c] transition-colors group-hover:text-[#7f3812]"
        >
          {story.ctaLabel}
          <span
            aria-hidden
            className="text-[13px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            ↗
          </span>
        </span>
      </div>

      <div className="relative mt-auto aspect-[16/7.2] w-full overflow-hidden bg-[#dedcd7] lg:min-h-[210px] lg:aspect-auto lg:flex-1">
        <Image
          src={story.image}
          alt={story.imageAlt}
          fill
          sizes="(max-width: 1024px) 100vw, 58vw"
          className="object-cover object-center grayscale transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    </Link>
  );
}

function RecognitionItemCard({ item }: { item: RecognitionCard }) {
  const isExternal = /^https?:\/\//.test(item.href);

  return (
    <Link
      href={item.href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="group flex flex-1 cursor-pointer flex-col gap-4 rounded-[10px] border border-[#e8e5de] bg-[#fbfbfa] p-4 transition-colors hover:border-[#d5cfc4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9e491c]/55 focus-visible:ring-offset-2 sm:flex-row sm:items-center sm:gap-6 sm:p-5"
    >
      <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-[6px] bg-[#dcdad4] sm:h-[118px] sm:w-[152px] sm:aspect-auto">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="(max-width: 640px) 100vw, 160px"
          className={`object-cover grayscale transition-transform duration-500 ease-out group-hover:scale-[1.04] ${item.imagePosition ?? "object-center"}`}
        />
      </div>

      <div className="min-w-0 flex-1">
        <p
          className="text-[11px] font-semibold tracking-[0.13em] uppercase"
          style={{ color: accent }}
        >
          {item.eyebrow}
        </p>

        <h3
          data-gsap-reveal
          className="mt-1.5 font-['Times_New_Roman',Times,serif] text-[20px] font-medium leading-[1.2] tracking-[-0.015em] text-[#1c1a17] sm:text-[22px]"
        >
          {item.title}
        </h3>

        <span
          className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#9e491c] transition-colors group-hover:text-[#7f3812]"
        >
          {item.ctaLabel}
          <span
            aria-hidden
            className="text-[12px] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          >
            ↗
          </span>
        </span>
      </div>
    </Link>
  );
}

function PlaceholderCard({
  eyebrow,
  title,
}: {
  eyebrow: string;
  title: string;
}) {
  return (
    <article className="rounded-[10px] border border-[#e3e0d9] bg-[#ebe9e4] px-5 py-5 sm:px-6 sm:py-6">
      <p
        className="text-[11px] font-semibold tracking-[0.13em] uppercase"
        style={{ color: accent }}
      >
        {eyebrow}
      </p>
      <p
        className="mt-1 font-['Times_New_Roman',Times,serif] text-[21px] font-normal italic leading-[1.25] text-[#22201d] sm:text-[22px]"
      >
        {title}
      </p>
    </article>
  );
}

export function BlogsMediaSection() {
  const [active, setActive] = useState<Filter>("All stories");

  return (
    <section
      aria-label="Media and Recognition"
      className="border-t border-[#e8e5de] bg-[#f6f5f1] px-6 py-20 sm:py-28 lg:px-10 lg:py-36"
    >
      <div className="mx-auto max-w-[1140px]">
        {/* Section header */}
        <div className="mx-auto max-w-4xl text-center">
          <p
            className="text-[11px] font-semibold tracking-[0.18em] uppercase sm:text-[12px]"
            style={{ color: accent }}
          >
            Media and Recognition
          </p>

          <MeltyText
            as="h2"
            text="In conversation with the industry."
            className="mt-3 font-['Times_New_Roman',Times,serif] text-[clamp(2rem,3.6vw,3.1rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#1c1a17]"
            lineClassName="lg:whitespace-nowrap"
            initialScaleX={1}
            initialScaleY={1.12}
          />

          <p
            className="mt-2.5 font-['Times_New_Roman',Times,serif] text-[16px] leading-[1.55] text-[#35322e] sm:text-[18px]"
          >
            Interviews, recognitions, and perspectives from a career in
            hospitality.
          </p>
        </div>

        {/* Filter pills */}
        <div
          className="mt-7 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3"
          role="group"
          aria-label="Filter stories by category"
        >
          {filters.map((filter) => {
            const isActive = active === filter;
            return (
              <button
                key={filter}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(filter)}
                className={`cursor-pointer rounded-full border px-5 py-1.5 text-[13px] font-medium transition-colors duration-200 ${
                  isActive
                    ? "border-[#9e491c] bg-[#9e491c] text-white"
                    : "border-[#d6d3cb] bg-[#f8f7f4] text-[#33302c] hover:border-[#9e491c]/55 hover:text-[#cc5500]"
                }`}
              >
                {filter}
              </button>
            );
          })}
        </div>

        {/* Story grid */}
        {active === "All stories" && (
          <div className="mt-10 grid gap-4 lg:mt-11 lg:grid-cols-[minmax(0,1.26fr)_minmax(0,1fr)] lg:items-stretch lg:gap-5">
            <FeaturedCard story={featuredStory} />

            <div className="flex flex-col gap-4 lg:gap-5">
              {recognitionItems.map((item) => (
                <RecognitionItemCard key={item.id} item={item} />
              ))}
              <div className="grid gap-4 sm:grid-cols-2 lg:gap-5">
                <PlaceholderCard {...perspectivesPlaceholder} />
                <PlaceholderCard {...blogsPlaceholder} />
              </div>
            </div>
          </div>
        )}

        {active === "Interviews" && (
          <div className="mx-auto mt-10 max-w-2xl lg:mt-11">
            <FeaturedCard story={featuredStory} />
          </div>
        )}

        {active === "Recognition" && (
          <div className="mx-auto mt-10 grid max-w-5xl gap-5 sm:grid-cols-2 lg:mt-11">
            {recognitionItems.map((item) => (
              <RecognitionItemCard key={item.id} item={item} />
            ))}
          </div>
        )}

        {active === "Perspectives" && (
          <div className="mx-auto mt-10 max-w-xl lg:mt-11">
            <PlaceholderCard {...perspectivesPlaceholder} />
          </div>
        )}

        {active === "Blogs" && (
          <div className="mx-auto mt-10 max-w-xl lg:mt-11">
            <PlaceholderCard {...blogsPlaceholder} />
          </div>
        )}
      </div>
    </section>
  );
}
