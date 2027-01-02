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

function buildCornerPath(dots: Point[], start?: Point) {
  if (dots.length === 0) return "";

  const first = dots[0];
  const last = dots[dots.length - 1];
  const knots: Point[] = [start ?? { x: first.x - 36, y: first.y - 120 }];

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
    marker: "1993–1994",
    title: "The first chapter",
    place: "THE OBEROI GROUP",
    body: "Early training in luxury hospitality—learning service discipline, attention to detail, and the standards that define guest experience.",
    caption: "the first chapter",
    tilt: "left" as const,
    image: "/images/journey-oberoi-real.jpg",
    imageAlt: "The Oberoi hotel reflection pool at dusk",
    imageWidth: 1372,
    imageHeight: 1190,
    captionRotate: -8,
    framed: true,
  },
  {
    marker: "1994-1997",
    title: "Where the journey took root",
    place: "MAYFAIR ROULKELA",
    body: "Hotel operations laid the foundation: understanding the guest, supporting the team, and learning how a hotel works.",
    caption: "where the journey took root",
    tilt: "left" as const,
    image: "/images/journey-rourkela-polaroid.webp",
    imageAlt: "MAYFAIR Rourkela entrance",
    imageWidth: 1217,
    imageHeight: 1079,
    captionRotate: -8,
  },
  {
    marker: "1997–1998",
    title: "Growing into responsibility",
    place: "MAYFAIR Darjeeling",
    body: "Management roles across Darjeeling to broaden his experience across destinations.",
    caption: "growing into responsibility",
    tilt: "right" as const,
    image: "/images/journey-darjeeling-polaroid.webp",
    imageAlt: "MAYFAIR Darjeeling cottage at dusk",
    imageWidth: 1210,
    imageHeight: 1071,
    captionRotate: 8,
  },
  {
    marker: "1998–1999",
    title: "Nostalgic atmosphere",
    place: "MAYFAIR ROULKELA",
    body: "Greater responsibility brought a closer understanding of people, service, and everyday hotel performance.",
    caption: "nostalgic atmosphere",
    tilt: "left" as const,
    image: "/images/journey-rourkela-courtyard-polaroid.webp",
    imageAlt: "MAYFAIR Rourkela courtyard and poolside lounge",
    imageWidth: 1217,
    imageHeight: 1079,
    captionRotate: -8,
  },
  {
    marker: "1999-2005",
    title: "Leading a hotel",
    place: "MAYFAIR Lagoon",
    body: "As General Manager, he brought the whole picture together: teams, guest experiences, and business performance.",
    caption: "leading a hotel",
    tilt: "right" as const,
    image: "/images/journey-lagoon-polaroid.webp",
    imageAlt: "MAYFAIR Lagoon poolside and pavilion at dusk",
    imageWidth: 1210,
    imageHeight: 1071,
    captionRotate: 8,
  },
  {
    marker: "2005–2010",
    title: "Thinking beyond one property",
    place: "MAYFAIR Hotels & Resorts",
    body: "Advanced from Vice President — Sales & Marketing to Executive Vice President — Business Planning & Development, driving growth and strategy.",
    caption: "a wider perspective",
    tilt: "left" as const,
    image: "/images/journey-mayfair-collage-polaroid.webp",
    imageAlt: "Collage of MAYFAIR Hotels & Resorts properties",
    imageWidth: 1217,
    imageHeight: 1079,
    captionRotate: -8,
  },
  {
    marker: "2010–2021",
    title: "Helping lead the group",
    place: "MAYFAIR Hotels & Resorts",
    body: "As Chief Operating Officer and later Executive Director, operational experience met broader business leadership.",
    caption: "helping lead the group",
    tilt: "right" as const,
    image: "/images/journey/mayfair-exterior.webp",
    imageAlt: "MAYFAIR resort courtyard illuminated at dusk",
    imageWidth: 1372,
    imageHeight: 1190,
    captionRotate: 8,
    framed: true,
  },
  {
    marker: "2021–Present",
    title: "Opening a regional chapter",
    place: "Atmosphere Core",
    body: "Leading the group’s business across India, Nepal, Bhutan, and Sri Lanka.",
    caption: "a regional chapter",
    tilt: "left" as const,
    image: "/images/atmosphere-heritage-palace.webp",
    imageAlt: "Atmosphere Core heritage palace courtyard illuminated at dusk",
    imageWidth: 1372,
    imageHeight: 1190,
    captionRotate: -8,
    framed: true,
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
              className="shrink-0 font-inter text-[2.85rem] leading-none font-semibold tracking-tight sm:text-[3.5rem] lg:text-[4rem]"
              style={{ color: accent }}
            >
              {marker}
            </p>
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
}: {
  chapter: (typeof earlyChapters)[number];
}) {
  const lines = chapter.title.split("\n");
  const isFramed = "framed" in chapter && chapter.framed;

  return (
    <article className="relative rounded-[18px] border border-[#e5dbd0] bg-[#fcf9f4]/90 px-4 pt-5 pb-5 shadow-[0_2px_10px_rgba(120,78,42,0.04)]">
      {/* Header: marker | title */}
      <div className="flex items-stretch gap-2.5 sm:gap-3">
        <p
          className="shrink-0 self-center whitespace-nowrap font-inter text-[clamp(1.05rem,4.4vw,1.5rem)] leading-none font-semibold tracking-tight"
          style={{ color: accent }}
        >
          {chapter.marker}
        </p>
        <span
          className="my-0.5 w-[1px] shrink-0 rounded-full bg-[#cc5500]/40"
          aria-hidden
        />
        <div
          role="heading"
          aria-level={3}
          className="self-center font-['Georgia','Times_New_Roman',Times,serif] text-[clamp(1.05rem,4.2vw,1.25rem)] leading-[1.18] font-normal tracking-[-0.01em] text-[#221f1c] text-balance"
        >
          {lines.map((line) => (
            <span key={line} className="block">
              {line}
            </span>
          ))}
        </div>
      </div>

      {/* Body copy + polaroid photo */}
      <div className="mt-4 grid grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] items-center gap-3">
        <div className="min-w-0">
          <p
            className="text-[10.5px] font-semibold leading-[1.35] tracking-[0.06em] uppercase"
            style={{ color: accent }}
          >
            {chapter.place}
          </p>
          <p className="mt-2 font-[family-name:var(--font-open-sans)] text-[11px] leading-[1.52] text-[#4a433d]">
            {chapter.body}
          </p>
        </div>

        <div className="relative flex items-center justify-end">
          {isFramed ? (
            <div
              className={`-mr-1 w-full bg-white p-[5px] shadow-[0_10px_22px_rgba(34,26,18,0.15)] ${chapter.tilt === "right" ? "rotate-[3.5deg]" : "-rotate-[3.5deg]"
                }`}
            >
              <Image
                src={chapter.image}
                alt={chapter.imageAlt}
                width={chapter.imageWidth}
                height={chapter.imageHeight}
                className="block aspect-[686/595] h-auto w-full object-cover"
                sizes="44vw"
              />
            </div>
          ) : (
            <Image
              src={chapter.image}
              alt={chapter.imageAlt}
              width={chapter.imageWidth}
              height={chapter.imageHeight}
              className="-mr-2 h-auto w-[112%] max-w-none object-contain drop-shadow-[0_6px_14px_rgba(65,38,18,0.12)]"
              sizes="48vw"
            />
          )}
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
      {"framed" in chapter && chapter.framed ? (
        <div
          ref={frameRef}
          className={`my-5 inline-block bg-white p-[8px] shadow-[0_14px_30px_rgba(34,26,18,0.16)] sm:p-[10px] ${chapter.tilt === "right" ? "rotate-[4deg]" : "-rotate-[4deg]"
            }`}
        >
          <Image
            src={chapter.image}
            alt={chapter.imageAlt}
            width={chapter.imageWidth}
            height={chapter.imageHeight}
            className="block h-auto w-[min(78vw,430px)] object-cover"
            sizes="(max-width: 767px) 78vw, 430px"
          />
        </div>
      ) : (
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
      )}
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
    topBleed: number;
  }>({
    d: "",
    dots: [],
    width: 0,
    height: 0,
    topBleed: 40,
  });

  const measure = useCallback(() => {
    const timeline = timelineRef.current;
    if (!timeline || window.innerWidth < 1024) {
      setCurve({ d: "", dots: [], width: 0, height: 0, topBleed: 40 });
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

    let start: Point | undefined;
    const headingEl = document.getElementById("early-chapters-heading");
    const introSection = headingEl?.closest("section");
    if (headingEl && introSection && dots.length > 0) {
      const pinSpacer = introSection.parentElement?.classList.contains(
        "pin-spacer",
      )
        ? introSection.parentElement
        : introSection;
      const distFromIntroBottom =
        introSection.getBoundingClientRect().bottom -
        headingEl.getBoundingClientRect().bottom;
      const startY =
        pinSpacer.getBoundingClientRect().bottom -
        distFromIntroBottom -
        bounds.top +
        14;
      start = {
        x: bounds.width / 2,
        y: Math.min(startY, dots[0].y - 60),
      };
    }

    const topBleed = start ? Math.max(40, Math.ceil(-start.y) + 40) : 40;

    setCurve({
      d: buildCornerPath(dots, start),
      dots,
      width: bounds.width,
      height: bounds.height,
      topBleed,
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

        <section className="relative z-20 overflow-x-clip bg-[linear-gradient(180deg,#fcf9f4_0%,#faf4ec_55%,#f8f0e6_100%)] px-4 pt-8 pb-20 sm:px-6 sm:pt-12 lg:-mt-28 lg:px-10 lg:pt-2 lg:pb-28">
          <Image
            src="/images/background-image/journey/02-Journey-Hospitality-Resort-Panorama.webp"
            alt=""
            width={2172}
            height={724}
            className="pointer-events-none absolute top-[10rem] right-0 z-0 hidden h-auto w-[78%] max-w-[680px] opacity-[0.18] mix-blend-multiply select-none lg:block"
            sizes="680px"
            aria-hidden
          />

          {/* Mobile card layout (< 1024px) */}
          <div className="relative z-10 mx-auto flex max-w-[520px] flex-col gap-4 lg:hidden">
            {earlyChapters.map((chapter) => (
              <MobileChapterCard key={chapter.marker} chapter={chapter} />
            ))}
          </div>

          {/* Desktop layout (>= 1024px) */}
          <div
            ref={timelineRef}
            className="relative z-10 mx-auto hidden max-w-[1320px] overflow-visible pt-0 pb-20 lg:block"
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
              topBleed={curve.topBleed}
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