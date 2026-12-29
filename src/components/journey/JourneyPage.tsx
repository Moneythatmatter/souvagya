"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { AboutCountriesSection } from "@/components/about/AboutCountriesSection";
import { Navbar } from "@/components/home/Navbar";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { MeltyText } from "@/components/shared/MeltyText";
import { PageFooter } from "@/components/shared/PageFooter";
import { TimelineScrollCurve } from "@/components/shared/TimelineScrollCurve";
import { JourneyIntroSection } from "@/components/journey/JourneyIntroSection";
import {
  JourneyDoctorateContent,
  JourneyMayfairInkSection,
  JourneyNextChapterContent,
} from "@/components/journey/JourneyMayfairInkSection";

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
    image: "/images/journey-foundations.webp",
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
    image: "/images/journey-association.webp",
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
    image: "/images/journey-lead.webp",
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
    image: "/images/journey-perspective.webp",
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
    image: "/images/journey-forward.webp",
    imageAlt: "Team working together around laptops",
    imageWidth: 686,
    imageHeight: 595,
    captionRotate: -8,
  },
];

const regions = [
  { name: "India", image: "/images/leadership-india.webp", width: 324, height: 266 },
  { name: "Nepal", image: "/images/leadership-nepal-art.webp", width: 337, height: 266 },
  { name: "Bhutan", image: "/images/leadership-bhutan-art.webp", width: 331, height: 266 },
  { name: "Sri Lanka", image: "/images/leadership-sri-lanka-art.webp", width: 331, height: 266 },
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
  const compactMarker = marker.length <= 4;

  return (
    <div className="w-full max-w-[40rem] text-left">
      {compactMarker ? (
        <div className="flex items-stretch gap-4 sm:gap-5">
          <p
            className="shrink-0 self-center font-['Georgia','Times_New_Roman',Times,serif] text-[3.1rem] leading-none font-bold tracking-tight sm:text-[3.75rem] lg:text-[4.25rem]"
            style={{ color: accent }}
          >
            {marker}
          </p>
          <span
            className="my-1 w-[1.5px] shrink-0 rounded-full opacity-65"
            style={{ backgroundColor: accent }}
            aria-hidden
          />
          <h3 className="self-center font-['Georgia','Times_New_Roman',Times,serif] text-[1.65rem] leading-[1.12] font-normal tracking-tight text-[#221f1c] sm:text-[2.15rem] lg:text-[2.5rem]">
            {lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h3>
        </div>
      ) : (
        <div>
          <div className="flex items-center gap-4">
            <p
              className="shrink-0 font-['Georgia','Times_New_Roman',Times,serif] text-[2.85rem] leading-none font-bold tracking-tight sm:text-[3.5rem] lg:text-[4rem]"
              style={{ color: accent }}
            >
              {marker}
            </p>
            <span
              className="h-[1px] flex-1 opacity-45"
              style={{ backgroundColor: accent }}
              aria-hidden
            />
          </div>
          <h3 className="mt-3 font-['Georgia','Times_New_Roman',Times,serif] text-[1.65rem] leading-[1.12] font-normal tracking-tight text-[#221f1c] sm:text-[2.15rem] lg:text-[2.5rem]">
            {lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h3>
        </div>
      )}

      {/* Delicate burnt-orange accent arc below the heading */}
      <svg
        viewBox="0 0 180 12"
        fill="none"
        className="pointer-events-none mt-3 h-2.5 w-[130px] sm:w-[155px]"
        aria-hidden
      >
        <path
          d="M2 10C48 2 126 2 178 8"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
          strokeOpacity="0.82"
        />
      </svg>

      <p
        className="mt-4 text-[13.5px] font-semibold tracking-[0.09em] uppercase sm:text-[15px]"
        style={{ color: accent }}
      >
        {place}
      </p>

      <div className="mt-4 flex items-stretch gap-3.5 sm:gap-4">
        <span
          className="w-[2px] shrink-0 rounded-full opacity-80"
          style={{ backgroundColor: accent }}
          aria-hidden
        />
        <p className="font-[family-name:var(--font-open-sans)] text-[15.5px] leading-[1.62] text-[#4a433d] sm:text-[16.5px]">
          {body}
        </p>
      </div>
    </div>
  );
}

function MobileChapterCard({
  chapter,
  index,
}: {
  chapter: (typeof earlyChapters)[number];
  index: number;
}) {
  const lines = chapter.title.split("\n");
  const compactMarker = chapter.marker.length <= 4;
  const tiltRight = index % 2 === 1;

  return (
    <article className="relative overflow-visible rounded-[18px] border border-[#e5dbd0] bg-[#fcf9f4]/90 px-4 pt-5 pb-5 shadow-[0_2px_10px_rgba(120,78,42,0.04)]">
      {/* Header: marker + title */}
      {compactMarker ? (
        <div className="flex items-stretch gap-3">
          <p
            className="shrink-0 self-center font-['Georgia','Times_New_Roman',Times,serif] text-[2.25rem] leading-none font-bold tracking-tight"
            style={{ color: accent }}
          >
            {chapter.marker}
          </p>
          <span
            className="my-1 w-[1px] shrink-0 rounded-full bg-[#cc5500]/35"
            aria-hidden
          />
          <div
            role="heading"
            aria-level={3}
            className="self-center font-['Georgia','Times_New_Roman',Times,serif] text-[1.15rem] leading-[1.18] font-normal tracking-[-0.01em] text-[#221f1c] text-balance"
          >
            {lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <div className="flex items-center gap-3">
            <p
              className="shrink-0 font-['Georgia','Times_New_Roman',Times,serif] text-[2rem] leading-none font-bold tracking-tight"
              style={{ color: accent }}
            >
              {chapter.marker}
            </p>
            <span
              className="h-[1px] flex-1 bg-[#cc5500]/35"
              aria-hidden
            />
          </div>
          <div
            role="heading"
            aria-level={3}
            className="mt-2 font-['Georgia','Times_New_Roman',Times,serif] text-[1.15rem] leading-[1.18] font-normal tracking-[-0.01em] text-[#221f1c] text-balance"
          >
            {lines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Subtle curved orange underline */}
      <svg
        viewBox="0 0 120 10"
        fill="none"
        className="pointer-events-none mt-2.5 h-2 w-[82px]"
        aria-hidden
      >
        <path
          d="M2 8C34 2 84 2 118 6"
          stroke={accent}
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeOpacity="0.72"
        />
      </svg>

      {/* Body copy + tilted polaroid collage */}
      <div className="mt-2.5 grid grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] items-start gap-2.5">
        <div className="min-w-0 pr-0.5">
          <p
            className="text-[10.5px] font-semibold leading-[1.35] tracking-[0.04em] uppercase"
            style={{ color: accent }}
          >
            {chapter.place}
          </p>
          <p className="mt-2.5 font-[family-name:var(--font-open-sans)] text-[12px] leading-[1.48] text-[#3d3630]">
            {chapter.body}
          </p>
        </div>

        <div className="relative -mr-2.5 mt-0.5 flex justify-end">
          {/* Layered orange accent card peeking behind the Polaroid photo */}
          <div
            className={`pointer-events-none absolute top-[11%] right-[7%] bottom-[13%] left-[9%] rounded-[3px] ${
              tiltRight
                ? "rotate-[5deg] translate-y-[-3px] bg-[#f27a24]"
                : "-rotate-[7deg] translate-y-[-4px] bg-[#f27a24]"
            }`}
            aria-hidden
          />
          <Image
            src={chapter.image}
            alt={chapter.imageAlt}
            width={chapter.imageWidth}
            height={chapter.imageHeight}
            className="relative z-10 h-auto w-[114%] max-w-none object-contain drop-shadow-[0_6px_14px_rgba(65,38,18,0.12)]"
            sizes="48vw"
          />
        </div>
      </div>
    </article>
  );
}

function ChapterRow({
  chapter,
  imageOnLeft,
  showDivider,
  frameRef,
}: {
  chapter: (typeof earlyChapters)[number];
  imageOnLeft: boolean;
  showDivider: boolean;
  frameRef: (node: HTMLDivElement | null) => void;
}) {
  const photo = (
    <figure className="relative flex flex-col items-center">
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
      <div
        className="-mt-3 flex flex-col items-center sm:-mt-5"
        style={{ rotate: `${chapter.captionRotate}deg` }}
      >
        <figcaption className="text-center font-[family-name:var(--font-fasthand)] text-[32px] leading-none text-[#3a332d] sm:text-[38px]">
          {chapter.caption}
        </figcaption>
        <svg
          viewBox="0 0 140 10"
          fill="none"
          className="pointer-events-none mt-1 h-2 w-[108px] sm:w-[130px]"
          aria-hidden
        >
          <path
            d="M2 8C40 2 98 2 138 7"
            stroke={accent}
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeOpacity="0.82"
          />
        </svg>
      </div>
    </figure>
  );

  return (
    <article className="relative z-10 py-9 lg:py-8">
      <div className="grid items-start gap-7 lg:grid-cols-2 lg:gap-x-36">
        {imageOnLeft ? (
          <>
            <div className="order-2 flex justify-center lg:order-1 lg:justify-end">
              {photo}
            </div>
            <div className="order-1 flex justify-center lg:order-2 lg:justify-start lg:pt-10 lg:ps-6">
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
      </div>
      {showDivider ? (
        <div
          className="mt-10 h-px w-full bg-[#cc5500]/20 lg:hidden"
          aria-hidden
        />
      ) : null}
    </article>
  );
}

export function JourneyPage() {
  const reducedMotion = useReducedMotion();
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
    <div className="overflow-x-clip bg-white text-[#222]">
      <div className="relative flex min-h-[100svh] flex-col overflow-x-clip bg-[linear-gradient(180deg,#f8f6f2_0%,#f5f2ed_100%)]">
        {/* Soft warm grain overlay for tactile paper feel */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.28]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(140,120,100,0.08) 0.75px, transparent 0.75px)",
            backgroundSize: "14px 14px",
          }}
          aria-hidden
        />

        <Navbar backgroundClassName="bg-transparent" />

        <section className="relative z-10 flex flex-1 flex-col justify-between bg-transparent">
          <div className="relative z-10 mx-auto grid w-full max-w-[1280px] items-center gap-8 px-6 pt-8 pb-4 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:gap-12 lg:px-10 lg:pt-14 lg:pb-2">
            {/* Copy column: centered on mobile, left-aligned on desktop */}
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              <div className="mb-4 inline-flex flex-col items-center -rotate-[3deg] sm:mb-5 lg:items-start">
                <p
                  className="pointer-events-none font-[family-name:var(--font-fasthand)] text-[clamp(2.15rem,5.4vw,3.25rem)] leading-none text-[#4a4642]"
                  aria-hidden
                >
                  <span className="sr-only">My Journey</span>
                  <CalligraphySignature
                    text="My Journey"
                    color="#4a4642"
                    align="center"
                    trigger="mount"
                    delay={0.1}
                    className="lg:mx-0"
                  />
                </p>
                <svg
                  viewBox="0 0 220 20"
                  fill="none"
                  className="pointer-events-none -mt-0.5 h-3 w-[155px] overflow-visible sm:h-3.5 sm:w-[195px]"
                  aria-hidden
                >
                  <motion.path
                    d="M4 15C58 5 128 3 216 9"
                    stroke={accent}
                    strokeWidth="2.6"
                    strokeLinecap="round"
                    initial={
                      reducedMotion
                        ? { pathLength: 1, opacity: 0.92 }
                        : { pathLength: 0, opacity: 0 }
                    }
                    animate={{ pathLength: 1, opacity: 0.92 }}
                    transition={
                      reducedMotion
                        ? { duration: 0 }
                        : {
                          pathLength: {
                            duration: 0.65,
                            delay: 0.6,
                            ease: [0.22, 1, 0.36, 1],
                          },
                          opacity: { duration: 0.15, delay: 0.55 },
                        }
                    }
                  />
                </svg>
              </div>

              <MeltyText
                as="h1"
                className="text-center font-['Georgia','Times_New_Roman',Times,serif] text-[clamp(2.45rem,4.9vw,4.55rem)] font-normal tracking-[-0.025em] text-[#1e1d1b] lg:text-left"
                lineClassName="leading-[1.08] sm:whitespace-nowrap"
                initialScaleX={1}
                initialScaleY={1.08}
                text={[
                  "A career isn\u2019t built in",
                  [{ text: "a single moment.", style: { color: accent } }],
                ]}
              />

              <p className="hero-copy-rise mt-4 max-w-[29rem] font-[family-name:var(--font-open-sans)] text-[clamp(1.05rem,1.55vw,1.3rem)] leading-[1.55] text-[#3d3a36] sm:mt-5 lg:max-w-[35rem]">
                It&apos;s shaped by every responsibility taken, every challenge
                encountered, and every opportunity to grow.
              </p>
            </div>

            {/* Rounded group photo card */}
            <div className="relative mx-auto w-full max-w-[560px] lg:mx-0 lg:translate-x-6 lg:justify-self-end xl:translate-x-10">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] shadow-[0_14px_38px_rgba(40,32,24,0.12)] sm:rounded-[18px]">
                <Image
                  src="/images/_C9A8418.webp"
                  alt="Souvagya Mohapatra"
                  fill
                  priority
                  className="object-cover object-[50%_28%]"
                  sizes="(max-width: 1024px) 92vw, 560px"
                />
              </div>
            </div>
          </div>

          {/* Hospitality pavilion & catamaran illustration spanning the bottom */}
          <div className="relative z-0 mt-6 w-full overflow-hidden sm:mt-6 lg:-mt-2 xl:-mt-4">
            <Image
              src="/images/background-image/journey/Journey-Catamaran-Palms-Engraving-HD.webp"
              alt=""
              width={2172}
              height={724}
              priority
              className="pointer-events-none relative left-1/2 h-auto w-[138%] max-w-none -translate-x-1/2 object-contain object-bottom mix-blend-multiply select-none sm:left-0 sm:w-full sm:translate-x-0"
              sizes="(max-width: 640px) 138vw, 100vw"
              aria-hidden
            />
          </div>
        </section>
      </div>

      <main>
        <JourneyIntroSection />

        <section className="relative z-20 overflow-x-clip bg-[linear-gradient(180deg,#fdfbf7_0%,#fbf5ec_58%,#f8efe3_100%)] px-4 pt-10 pb-24 sm:px-6 sm:pt-14 lg:bg-[linear-gradient(180deg,#fcf9f4_0%,#faf4ec_55%,#f8f0e6_100%)] lg:px-10 lg:pt-32 lg:pb-28">
          {/* Mobile background resort panorama anchored top-right */}
          <Image
            src="/images/background-image/journey/02-Journey-Hospitality-Resort-Panorama.webp"
            alt=""
            width={2172}
            height={724}
            className="pointer-events-none absolute top-4 -right-6 z-0 h-auto w-[72%] max-w-[340px] opacity-[0.42] mix-blend-multiply select-none [mask-image:linear-gradient(to_bottom,#000_62%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,#000_62%,transparent_100%)] lg:hidden"
            sizes="72vw"
            aria-hidden
          />

          {/* Mobile layout (< 1024px) */}
          <div className="relative z-10 mx-auto max-w-[520px] lg:hidden">
            <header className="px-2 pb-7">
              <div
                role="heading"
                aria-level={2}
                className="font-['Georgia','Times_New_Roman',Times,serif] tracking-[-0.02em]"
              >
                <span className="block text-[2.1rem] leading-[0.98] font-bold text-[#1f1c19]">
                  The
                </span>
                <span
                  className="block text-[2.75rem] leading-[0.95] font-bold"
                  style={{ color: accent }}
                >
                  Journey
                </span>
              </div>

              <svg
                viewBox="0 0 180 12"
                fill="none"
                className="pointer-events-none mt-2 h-2.5 w-[108px]"
                aria-hidden
              >
                <path
                  d="M2 9C48 2 126 2 178 7"
                  stroke={accent}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeOpacity="0.8"
                />
              </svg>

              <p className="mt-3 max-w-[14rem] font-['Georgia','Times_New_Roman',Times,serif] text-[13.5px] leading-[1.38] text-[#35302b]">
                Key milestones that shaped a lifelong pursuit in hospitality.
              </p>
            </header>

            <div className="flex flex-col gap-4">
              {earlyChapters.map((chapter, index) => (
                <MobileChapterCard
                  key={chapter.marker}
                  chapter={chapter}
                  index={index}
                />
              ))}
            </div>
          </div>

          {/* Mobile bottom soft layered orange waves */}
          <svg
            viewBox="0 0 390 64"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[54px] w-full sm:h-[68px] lg:hidden"
            aria-hidden
          >
            <defs>
              <linearGradient
                id="journey-mobile-wave-back"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#f59a55" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#fdf6ee" stopOpacity="0.05" />
              </linearGradient>
              <linearGradient
                id="journey-mobile-wave-front"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#ee7b2d" stopOpacity="0.6" />
                <stop offset="100%" stopColor="#fbe3cb" stopOpacity="0.12" />
              </linearGradient>
            </defs>
            <path
              d="M0 30C68 10 132 52 214 34C282 19 332 4 390 18V64H0V30Z"
              fill="url(#journey-mobile-wave-back)"
            />
            <path
              d="M0 44C78 24 148 56 232 32C302 12 346 22 390 36V64H0V44Z"
              fill="url(#journey-mobile-wave-front)"
            />
          </svg>

          {/* Desktop layout (>= 1024px) */}
          <Image
            src="/images/background-image/journey/02-Journey-Hospitality-Resort-Panorama.webp"
            alt=""
            width={2172}
            height={724}
            className="pointer-events-none absolute top-[10rem] right-0 z-0 hidden h-auto w-[78%] max-w-[680px] opacity-[0.18] mix-blend-multiply select-none lg:block"
            sizes="680px"
            aria-hidden
          />

          <div
            ref={timelineRef}
            className="relative z-10 mx-auto hidden max-w-[1320px] overflow-visible pt-4 pb-20 lg:block"
          >
            <TimelineScrollCurve
              containerRef={timelineRef}
              d={curve.d}
              dots={curve.dots}
              width={curve.width}
              height={curve.height}
              color={accent}
              strokeWidth={1.75}
              dotRadius={5}
              dashArray="6 8"
            />

            <div className="flex flex-col">
              {earlyChapters.map((chapter, index) => (
                <ChapterRow
                  key={chapter.marker}
                  chapter={chapter}
                  imageOnLeft={index % 2 === 1}
                  showDivider={index < earlyChapters.length - 1}
                  frameRef={(node) => {
                    frameRefs.current[index] = node;
                  }}
                />
              ))}
            </div>
          </div>
        </section>

        <JourneyMayfairInkSection regions={regions} />

        <AboutCountriesSection regions={regions} />

        <section className="relative hidden overflow-hidden bg-[#e4e4e4] px-6 py-16 lg:px-10 lg:py-20 motion-reduce:block">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute top-6 -left-16 size-72 rounded-full bg-white/80 blur-3xl" />
            <div className="absolute top-1/4 right-0 size-80 rounded-full bg-white blur-3xl" />
            <div className="absolute bottom-0 left-1/3 size-64 rounded-full bg-white/70 blur-3xl" />
            <div className="absolute right-[12%] bottom-10 size-48 rounded-full bg-white/90 blur-2xl" />
          </div>
          <JourneyDoctorateContent />
        </section>

        <section className="relative hidden overflow-hidden bg-[#f7f5f2] px-6 py-16 text-[#222] lg:px-10 lg:py-20 motion-reduce:block">
          <JourneyNextChapterContent />
        </section>

      </main>

      <PageFooter
        lineOne="Over three decades behind him."
        lineTwo="New horizons still ahead."
        mobileLines={[
          "Over three decades",
          "behind him.",
          "New horizons",
          "still ahead.",
        ]}
      />
    </div>
  );
}