"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Navbar } from "@/components/home/Navbar";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { JourneyClosingSection } from "@/components/shared/JourneyClosingSection";
import { SiteFooter } from "@/components/shared/SiteFooter";

const accent = "#cc5500";

type Point = { x: number; y: number };

/** How far each arc leans into the gutter. Uneven so the waves don't repeat. */
const CURVE_REACH = [52, 40, 58, 36, 46];

/** Smooth curve through every point. Tangents match, so there is no corner. */
function smoothSpline(knots: Point[]) {
  if (knots.length === 0) return "";

  let d = `M ${knots[0].x.toFixed(1)} ${knots[0].y.toFixed(1)}`;

  for (let i = 0; i < knots.length - 1; i++) {
    const p0 = knots[Math.max(0, i - 1)];
    const p1 = knots[i];
    const p2 = knots[i + 1];
    const p3 = knots[Math.min(knots.length - 1, i + 2)];
    const c1x = p1.x + (p2.x - p0.x) / 6;
    const c1y = p1.y + (p2.y - p0.y) / 6;
    const c2x = p2.x - (p3.x - p1.x) / 6;
    const c2y = p2.y - (p3.y - p1.y) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2.x.toFixed(1)} ${p2.y.toFixed(1)}`;
  }

  return d;
}

function buildCornerPath(dots: Point[]) {
  if (dots.length === 0) return "";

  const first = dots[0];
  const last = dots[dots.length - 1];
  const knots: Point[] = [{ x: first.x - 36, y: first.y - 120 }];

  for (let i = 0; i < dots.length; i++) {
    knots.push(dots[i]);
    const next = dots[i + 1];
    if (!next) continue;
    const sign = next.x < dots[i].x ? -1 : 1;
    const reach = CURVE_REACH[i % CURVE_REACH.length];
    knots.push({
      x: (dots[i].x + next.x) / 2 + sign * reach,
      y: (dots[i].y + next.y) / 2,
    });
  }

  const prev = dots[dots.length - 2] ?? first;
  knots.push({
    x: last.x + (last.x < prev.x ? -28 : 28),
    y: last.y + 150,
  });

  return smoothSpline(knots);
}

const earlyChapters = [
  {
    marker: "01",
    title: "Every journey has a\nstarting point.",
    place: "THE OBEROI GROUP · EARLY LUXURY HOSPITALITY EXPERIENCE",
    body: "His introduction to luxury hospitality began with The Oberoi Group, where he developed his early professional experience in the industry.",
    caption: "the foundations",
    tilt: "left" as const,
    image: "/images/journey-foundations.png",
    imageAlt: "Wooden resort and pool deck at sunset",
    imageWidth: 693,
    imageHeight: 604,
    captionRotate: -8,
  },
  {
    marker: "1994",
    title: "A new beginning. A lasting association.",
    place: "MAYFAIR HOTELS & RESORTS · MANAGER – OPERATIONS",
    body: "Joining MAYFAIR as Manager — Operations marked the beginning of a professional relationship that would span more than two decades.",
    caption: "a lasting association",
    tilt: "right" as const,
    image: "/images/journey-association.png",
    imageAlt: "White resort hotel and pool at dusk",
    imageWidth: 686,
    imageHeight: 595,
    captionRotate: 8,
  },
  {
    marker: "2000",
    title: "From understanding a hotel to leading one.",
    place: "MAYFAIR LAGOON, BHUBANESWAR · GENERAL MANAGER",
    body: "Taking responsibility for an entire property brought a new perspective on people, guest experience, operations, and business performance.",
    caption: "taking the lead",
    tilt: "left" as const,
    image: "/images/journey-lead.png",
    imageAlt: "Infinity pool overlooking the ocean",
    imageWidth: 686,
    imageHeight: 595,
    captionRotate: -8,
  },
  {
    marker: "2005–10",
    title: "The view expanded beyond a single property.",
    place:
      "MAYFAIR HOTELS & RESORTS • VICE PRESIDENT — SALES & MARKETING / EXECUTIVE VICE PRESIDENT — BUSINESS PLANNING & DEVELOPMENT",
    body: "His responsibilities moved into sales, marketing, business planning, and development, connecting the operational side of hospitality with wider commercial strategy.",
    caption: "a wider perspective",
    tilt: "left" as const,
    image: "/images/journey-perspective.png",
    imageAlt: "Meeting room prepared for planning",
    imageWidth: 693,
    imageHeight: 604,
    captionRotate: 8,
  },
  {
    marker: "2010",
    title: "The responsibility grew with the organisation.",
    place: "MAYFAIR HOTELS & RESORTS • CHIEF OPERATING OFFICER",
    body: "Years of experience across hotels and business functions led to a broader executive role overseeing group operations.",
    caption: "moving forward",
    tilt: "right" as const,
    image: "/images/journey-forward.png",
    imageAlt: "Team working together around laptops",
    imageWidth: 686,
    imageHeight: 595,
    captionRotate: -8,
  },
];

const regions = [
  { name: "India", image: "/images/leadership-india.png", width: 324, height: 266 },
  { name: "Nepal", image: "/images/leadership-nepal-art.png", width: 337, height: 266 },
  { name: "Bhutan", image: "/images/leadership-bhutan-art.png", width: 331, height: 266 },
  { name: "Sri Lanka", image: "/images/leadership-sri-lanka-art.png", width: 331, height: 266 },
];

function ChapterCopy({
  marker,
  title,
  place,
  body,
}: Pick<
  (typeof earlyChapters)[number],
  "marker" | "title" | "place" | "body"
>) {
  const lines = title.split("\n");

  return (
    <div className="w-full max-w-[40rem] text-left">
      <p
        className="text-[95px] leading-none font-extrabold tracking-tight max-[767px]:!text-[3.25rem]"
        style={{ color: accent }}
      >
        {marker}
      </p>
      <h3 className="mt-3 text-[52px] leading-[1.05] font-bold tracking-tight text-[#161616]">
        {lines.map((line) => (
          <span key={line} className="block">
            {line}
          </span>
        ))}
      </h3>
      <p
        className="mt-4 text-[16px] font-semibold tracking-[0.08em] uppercase"
        style={{ color: accent }}
      >
        {place}
      </p>
      <p className="mt-4 text-[16px] leading-[1.65] text-[#8a8a8a]">{body}</p>
    </div>
  );
}

function ChapterRow({
  chapter,
  imageOnLeft,
  frameRef,
}: {
  chapter: (typeof earlyChapters)[number];
  imageOnLeft: boolean;
  frameRef: (node: HTMLDivElement | null) => void;
}) {
  const photo = (
    <figure className="flex flex-col items-center">
      <div ref={frameRef}>
        <Image
          src={chapter.image}
          alt={chapter.imageAlt}
          width={chapter.imageWidth}
          height={chapter.imageHeight}
          className="max-w-full object-contain max-[767px]:!h-auto max-[767px]:!w-full"
          style={{ width: "545.61px", height: "447.22px" }}
          sizes="546px"
        />
      </div>
      <figcaption
        className="-mt-10 text-center font-[family-name:var(--font-fasthand)] text-[40px] leading-none"
        style={{ color: accent, rotate: `${chapter.captionRotate}deg` }}
      >
        {chapter.caption}
      </figcaption>
    </figure>
  );

  return (
    <article className="relative z-10 grid items-start gap-8 py-8 lg:grid-cols-2 lg:gap-x-36 lg:py-7">
      {imageOnLeft ? (
        <>
          <div className="flex justify-center lg:justify-end">{photo}</div>
          <div className="flex justify-center lg:justify-start lg:pt-10 lg:ps-6">
            <ChapterCopy {...chapter} />
          </div>
        </>
      ) : (
        <>
          <div className="flex justify-center lg:justify-end lg:pt-12 lg:pe-2">
            <ChapterCopy {...chapter} />
          </div>
          <div className="flex justify-center lg:justify-start">{photo}</div>
        </>
      )}
    </article>
  );
}

export function JourneyPage() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [curve, setCurve] = useState<{
    d: string;
    dots: Point[];
    width: number;
    height: number;
  }>({
    d: "",
    dots: [],
    width: 0,
    height: 0,
  });

  const measure = useCallback(() => {
    const timeline = timelineRef.current;
    if (!timeline || window.innerWidth < 1024) {
      setCurve({ d: "", dots: [], width: 0, height: 0 });
      return;
    }

    const bounds = timeline.getBoundingClientRect();
    const dots: Point[] = [];

    earlyChapters.forEach((_, index) => {
      const frame = frameRefs.current[index];
      if (!frame) return;
      const rect = frame.getBoundingClientRect();
      const imageOnLeft = index % 2 === 1;
      const x = imageOnLeft
        ? rect.right - bounds.left + 16
        : rect.left - bounds.left - 16;
      const y = rect.top - bounds.top + 10;
      dots.push({ x, y });
    });

    setCurve({
      d: buildCornerPath(dots),
      dots,
      width: bounds.width,
      height: bounds.height,
    });
  }, []);

  useEffect(() => {
    measure();
    const timeline = timelineRef.current;
    if (!timeline) return;

    const observer = new ResizeObserver(() => measure());
    observer.observe(timeline);
    frameRefs.current.forEach((frame) => {
      if (frame) observer.observe(frame);
    });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  return (
    <div className="overflow-x-hidden bg-white text-[#222]">
      <div className="flex h-dvh w-full flex-col">
      <Navbar />

      <section className="relative flex min-h-0 w-full flex-1 flex-col overflow-hidden bg-[#cc5503] px-6 py-5 text-white lg:px-10 lg:py-7">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute -top-16 right-10 size-56 rounded-full bg-white/20 blur-3xl" />
            <div className="absolute bottom-8 -left-10 size-48 rounded-full bg-white/15 blur-3xl" />
            <div className="absolute right-[8%] bottom-6 size-36 rounded-full bg-white/20 blur-2xl" />
          </div>
          <div className="relative mx-auto flex h-full min-h-0 w-full max-w-[1240px] flex-col">
            <p className="shrink-0 text-[13px] font-medium tracking-[0.16em] uppercase">
              Souvagya Mohapatra
            </p>
            <div className="mt-4 grid min-h-0 flex-1 items-center gap-6 lg:mt-3 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1fr)] lg:gap-8">
              <div className="min-w-0">
                <p className="font-[family-name:var(--font-fasthand)] text-[clamp(2.6rem,4.5vw,3.75rem)] leading-none">
                  My Journey
                </p>
                <h1 className="mt-2 font-[family-name:var(--font-inter)] text-[100px] font-semibold tracking-[-0.023em] text-white">
                  <span className="block leading-[96px] whitespace-nowrap">
                    A career isn&apos;t
                  </span>
                  <span className="block leading-[96px] whitespace-nowrap">
                    built in a single
                  </span>
                  <span className="block leading-[96px] whitespace-nowrap">
                    moment.
                  </span>
                </h1>
                <p className="mt-5 max-w-[36rem] font-[family-name:var(--font-open-sans)] text-[24px] leading-[33px] text-white">
                  It&apos;s shaped by every responsibility taken, every challenge
                  encountered, and every opportunity to grow.
                </p>
              </div>
              <div className="flex h-full min-h-0 items-center justify-center self-stretch lg:justify-end">
                <Image
                  src="/images/journey-hero.png"
                  alt="Souvagya Mohapatra walking through a garden courtyard"
                  width={451}
                  height={637}
                  priority
                  className="h-[min(100%,760px)] w-auto max-w-full object-contain"
                  sizes="46vw"
                />
              </div>
            </div>
          </div>
        </section>
      </div>

      <main>
        <section className="relative px-6 py-16 lg:px-10 lg:py-24">
          <p
            className="pointer-events-none absolute top-8 left-6 font-[family-name:var(--font-fasthand)] text-[clamp(4rem,16vw,7rem)] leading-none text-[#ececec] opacity-35 lg:left-10"
            aria-hidden
          >
            <CalligraphySignature text="My Journey" />
          </p>
          <div className="relative mx-auto max-w-5xl text-center">
            <p
              className="text-[16px] font-semibold tracking-[0.2em] uppercase"
              style={{ color: accent }}
            >
              More than three decades in hospitality
            </p>
            <h2 className="mt-6 text-[64px] font-semibold leading-[1.15] tracking-tight text-[#111]">
              Explore the chapters that shaped{" "}
              <span style={{ color: accent }}>Dr. Souvagya Mohapatra&apos;s</span>{" "}
              journey.
            </h2>
            <p
              className="mt-8 font-[family-name:var(--font-fasthand)] text-[40px]"
              style={{ color: accent }}
            >
              the beginning...
            </p>
          </div>
        </section>

        <section className="border-t border-[#f0f0f0] px-6 pb-8 pt-4 lg:px-10 lg:pb-10">
          <div className="mx-auto max-w-6xl text-center">
            <p
              className="font-[family-name:var(--font-fasthand)] text-[40px]"
              style={{ color: accent }}
            >
              the early chapters
            </p>
            <h2 className="mt-2 text-[100px] font-bold tracking-tight text-[#111]">
              Where it all <span style={{ color: accent }}>began.</span>
            </h2>
          </div>
        </section>

        <section className="px-6 pb-20 lg:px-10 lg:pb-28">
          <div
            ref={timelineRef}
            className="relative mx-auto max-w-[1320px] overflow-visible pt-8 pb-20"
          >
            {curve.d ? (
              <svg
                className="pointer-events-none absolute inset-0 hidden h-full w-full overflow-visible lg:block"
                viewBox={`0 0 ${curve.width} ${curve.height}`}
                preserveAspectRatio="none"
                aria-hidden
              >
                <path
                  d={curve.d}
                  fill="none"
                  stroke={accent}
                  strokeWidth="1.75"
                  strokeDasharray="6 8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {curve.dots.map((dot, index) => (
                  <circle
                    key={earlyChapters[index]?.marker ?? index}
                    cx={dot.x}
                    cy={dot.y}
                    r={5}
                    fill={accent}
                  />
                ))}
              </svg>
            ) : null}

            <div className="flex flex-col">
              {earlyChapters.map((chapter, index) => (
                <ChapterRow
                  key={chapter.marker}
                  chapter={chapter}
                  imageOnLeft={index % 2 === 1}
                  frameRef={(node) => {
                    frameRefs.current[index] = node;
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#cc5503] px-6 py-16 text-white lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-[16px] font-semibold tracking-[0.08em] uppercase text-white/85">
                2012 / MAYFAIR HOTELS &amp; RESORTS
              </p>
              <h2 className="mt-5 text-[92px] leading-[1.05] font-bold tracking-tight">
                Twenty-six years. From operations to executive leadership.
              </h2>
              <p className="mt-6 text-[16px] leading-[1.65] text-white/90">
                As Executive Director, he entered the final chapter of his long
                association with MAYFAIR—a period during which he had witnessed
                the group&apos;s expansion from one property to twelve.
              </p>
              <p className="mt-8 font-[family-name:var(--font-fasthand)] text-[40px] text-white/95">
                one defining chapter
              </p>
            </div>
            <div className="flex justify-center lg:justify-end">
              <Image
                src="/images/journey-mayfair-2012.png"
                alt="Souvagya Mohapatra with Mayfair colleagues"
                width={535}
                height={714}
                className="h-auto w-[min(100%,535px)]"
                sizes="535px"
              />
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#f4f4f4] px-6 py-16 lg:px-10 lg:py-24">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute top-8 -left-10 size-56 rounded-full bg-white/80 blur-3xl" />
            <div className="absolute top-1/3 right-0 size-72 rounded-full bg-white blur-3xl" />
            <div className="absolute bottom-6 left-1/4 size-48 rounded-full bg-white/70 blur-3xl" />
            <div className="absolute right-[18%] bottom-16 size-40 rounded-full bg-white/90 blur-2xl" />
          </div>
          <p className="relative mx-auto max-w-[47rem] text-center text-[clamp(1.35rem,2.3vw,1.85rem)] leading-[1.45] font-medium text-[#3a3a3a]">
            The transition brought an international perspective to a career built
            in Indian hospitality, with responsibilities
            <br />
            <strong className="font-bold text-[#2a2a2a]">
              spanning India, Nepal, Bhutan and Sri Lanka.
            </strong>
          </p>
          <ul className="relative mx-auto mt-16 grid max-w-6xl grid-cols-2 items-end gap-x-6 gap-y-12 lg:mt-20 lg:grid-cols-4 lg:gap-x-10">
            {regions.map((region) => (
              <li key={region.name} className="flex flex-col items-center">
                <Image
                  src={region.image}
                  alt=""
                  width={region.width}
                  height={region.height}
                  className="h-[205px] w-auto max-w-full object-contain object-bottom"
                  sizes="250px"
                />
                <p className="mt-4 text-center font-[family-name:var(--font-fasthand)] text-[1.65rem] text-[#3a3a3a]">
                  {region.name}
                </p>
              </li>
            ))}
          </ul>
        </section>

        <section className="relative overflow-hidden bg-[#f3f3f3] px-6 py-16 lg:px-10 lg:py-20">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute top-6 -left-16 size-72 rounded-full bg-white/80 blur-3xl" />
            <div className="absolute top-1/4 right-0 size-80 rounded-full bg-white blur-3xl" />
            <div className="absolute bottom-0 left-1/3 size-64 rounded-full bg-white/70 blur-3xl" />
            <div className="absolute right-[12%] bottom-10 size-48 rounded-full bg-white/90 blur-2xl" />
          </div>
          <div className="relative mx-auto grid max-w-[1360px] items-center gap-12 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-16">
            <figure className="mx-auto w-full max-w-[644px] lg:mx-0 lg:w-fit">
              <div className="relative bg-white p-3.5 shadow-[0_16px_40px_rgba(0,0,0,0.08)]">
                <Image
                  src="/images/journey-doctorate.png"
                  alt="Doctorate ceremony at ICFAI University, Gangtok"
                  width={660}
                  height={445}
                  className="max-w-full object-cover max-[767px]:!h-auto max-[767px]:!w-full"
                  style={{ width: "644px", height: "429px" }}
                  sizes="644px"
                />
                <span
                  className="absolute -bottom-5 -left-3 flex size-[104px] items-center justify-center rounded-full text-[20px] font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.16)]"
                  style={{
                    background:
                      "radial-gradient(circle at 35% 30%, #f8e7b0 0%, #e4bc58 42%, #c9962e 100%)",
                  }}
                >
                  2025
                </span>
              </div>
              <figcaption
                className="mt-8 ml-8 inline-block -rotate-6 font-[family-name:var(--font-fasthand)] text-[40px] leading-none"
                style={{ color: accent }}
              >
                a moment to remember
              </figcaption>
            </figure>
            <div className="lg:pt-2">
              <p className="text-[16px] font-medium text-[#2a2a2a]">
                2025 / ICFAI University, Gangtok
              </p>
              <h2 className="mt-4 text-[67px] leading-[1.05] font-bold tracking-tight text-[#111]">
                <span className="block">A recognition</span>
                <span className="block">of the journey.</span>
                <span className="block">Not the end of it.</span>
              </h2>
              <p className="mt-5 text-[18px] font-semibold" style={{ color: accent }}>
                Doctorate in Philosophy in Hospitality and Tourism
              </p>
              <p className="mt-4 max-w-[28rem] text-[18px] leading-[1.55] text-[#6a6a6a]">
                Conferred a Doctorate in Philosophy in Hospitality and Tourism for
                his contributions to the industry.
              </p>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden bg-[#1c1c1c] px-6 py-16 text-white lg:px-10 lg:py-20">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute -top-40 -right-32 size-[34rem] rounded-full bg-[#111]" />
            <div className="absolute -bottom-48 -left-24 size-[32rem] rounded-full bg-black/50" />
            <div className="absolute top-1/3 right-[18%] size-72 rounded-full bg-white/[0.03]" />
          </div>
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
            <div>
              <h2 className="text-[64px] leading-[1.02] font-bold tracking-tight">
                <span className="block">The next chapter</span>
                <span className="block">
                  is <span style={{ color: accent }}>taking shape.</span>
                </span>
              </h2>
              <p className="mt-6 max-w-xl text-[16px] leading-[1.65] text-white/90">
                With four South Asian markets under his regional leadership, the
                focus remains on new destinations, partnerships, and the continued
                evolution of luxury hospitality.
              </p>
              <p
                className="mt-6 font-[family-name:var(--font-fasthand)] text-[32px]"
                style={{ color: accent }}
              >
                still unfolding...
              </p>
            </div>
            <Image
              src="/images/journey-next-chapter.png"
              alt="Souvagya Mohapatra with the team at OZEN Reserve Bolifushi"
              width={518}
              height={343}
              className="mx-auto h-auto w-full max-w-[520px] lg:mx-0 lg:justify-self-end"
              sizes="(max-width: 1024px) 90vw, 520px"
            />
          </div>
        </section>

        <JourneyClosingSection
          lineOne="Over three decades behind him."
          lineTwo="New horizons still ahead."
        />
      </main>

      <SiteFooter />
    </div>
  );
}