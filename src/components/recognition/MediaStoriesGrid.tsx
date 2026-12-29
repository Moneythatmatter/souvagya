"use client";

import Link from "next/link";
import { useState } from "react";

const accent = "#cc5500";

const filters = [
  "All stories",
  "Interviews",
  "Recognition",
  "Perspectives",
] as const;

type Filter = (typeof filters)[number];

type Story = {
  title: string;
  body: string;
  year: string;
  category: Exclude<Filter, "All stories">;
  outlet: string;
  href: string;
};

const stories: Story[] = [
  {
    title: "Odisha's Global Hotelier",
    body: "A profile of his career progression, leadership across South Asia and recent doctoral recognition.",
    year: "2023",
    category: "Interviews",
    outlet: "INTERVIEW TIMES",
    href: "https://www.linkedin.com/in/iamsouvagyamohapatra",
  },
  {
    title: "Odisha's Global Hotelier",
    body: "A profile of his career progression, leadership across South Asia and recent doctoral recognition.",
    year: "2023",
    category: "Interviews",
    outlet: "INTERVIEW TIMES",
    href: "https://www.linkedin.com/in/iamsouvagyamohapatra",
  },
  {
    title: "Odisha's Global Hotelier",
    body: "A profile of his career progression, leadership across South Asia and recent doctoral recognition.",
    year: "2023",
    category: "Recognition",
    outlet: "INTERVIEW TIMES",
    href: "https://www.linkedin.com/in/iamsouvagyamohapatra",
  },
  {
    title: "Odisha's Global Hotelier",
    body: "A profile of his career progression, leadership across South Asia and recent doctoral recognition.",
    year: "2023",
    category: "Perspectives",
    outlet: "INTERVIEW TIMES",
    href: "https://www.linkedin.com/in/iamsouvagyamohapatra",
  },
  {
    title: "Odisha's Global Hotelier",
    body: "A profile of his career progression, leadership across South Asia and recent doctoral recognition.",
    year: "2023",
    category: "Interviews",
    outlet: "INTERVIEW TIMES",
    href: "https://www.linkedin.com/in/iamsouvagyamohapatra",
  },
  {
    title: "Odisha's Global Hotelier",
    body: "A profile of his career progression, leadership across South Asia and recent doctoral recognition.",
    year: "2023",
    category: "Recognition",
    outlet: "INTERVIEW TIMES",
    href: "https://www.linkedin.com/in/iamsouvagyamohapatra",
  },
];

export function MediaStoriesGrid() {
  const [active, setActive] = useState<Filter>("All stories");

  const visible =
    active === "All stories"
      ? stories
      : stories.filter((story) => story.category === active);

  return (
    <div>
      <div className="flex flex-wrap justify-center gap-3">
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActive(filter)}
            className={`cursor-pointer rounded-full border px-4 py-2 text-[13px] font-medium transition-colors ${active === filter
              ? "border-[#333] bg-white text-[#222]"
              : "border-[#d5d5d5] bg-transparent text-[#777] hover:border-[#bbb]"
              }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <ul className="mx-auto mt-12 grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((story, index) => (
          <li
            key={`${story.title}-${index}`}
            className="flex flex-col border border-[#e0e0e0] bg-white p-6"
          >
            <div className="flex items-start justify-between gap-3 text-[10px] font-semibold tracking-[0.12em] uppercase">
              <span style={{ color: accent }}>{story.outlet}</span>
              <span className="text-[#999]">{story.year}</span>
            </div>
            <h3
              data-gsap-reveal
              className="mt-6 text-2xl font-semibold leading-snug text-[#111]"
            >
              {story.title}
            </h3>
            <p className="mt-4 flex-1 text-[14px] leading-relaxed text-[#777]">
              {story.body}
            </p>
            <div className="mt-8 flex items-end justify-between gap-4">
              <Link
                href={story.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[15px] font-semibold text-[#111] transition-opacity hover:opacity-70"
              >
                Read story
                <span aria-hidden>↗</span>
              </Link>
              <span className="text-[10px] font-medium tracking-[0.14em] text-[#aaa] uppercase">
                {story.category === "Interviews" ? "INTERVIEW" : story.category.toUpperCase()}
              </span>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}