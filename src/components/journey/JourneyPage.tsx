"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { AboutCountriesSection } from "@/components/about/AboutCountriesSection";
import { Navbar } from "@/components/home/Navbar";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { ExpandingHeroPhoto } from "@/components/shared/ExpandingHeroPhoto";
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

  return (
    <div className="w-full max-w-[40rem] text-left">
      <p
        className="text-[67px] leading-none font-extrabold tracking-tight max-[767px]:!text-[3.25rem]"
        style={{ color: accent }}
      >
        {marker}
      </p>
      <h3 className="mt-3 text-[42px] leading-[1.05] font-normal tracking-tight text-[#161616]">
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
      <div className="relative overflow-x-clip bg-[radial-gradient(ellipse_60%_50%_at_78%_30%,rgba(255,253,249,0.92)_0%,transparent_70%),linear-gradient(180deg,#fcf9f4_0%,#faf5ee_55%,#f6efe5_100%)]">
        {/* Soft warm grain overlay for tactile paper feel */}
        <div
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.3]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(160,130,100,0.08) 0.75px, transparent 0.75px)",
            backgroundSize: "14px 14px",
          }}
          aria-hidden
        />

        <Navbar backgroundClassName="bg-transparent" />

        <section className="relative z-10 w-full bg-transparent px-6 pt-4 pb-6 sm:pt-6 sm:pb-8 lg:px-10 lg:pt-6 lg:pb-8">
          <div className="relative z-10 mx-auto grid w-full max-w-[1200px] items-center gap-6 md:grid-cols-[minmax(0,1.38fr)_minmax(0,0.68fr)] md:gap-4 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.72fr)] lg:gap-6">
            {/* Left column: script eyebrow with curved accent underline, editorial serif heading, barred subtitle */}
            <div className="flex flex-col items-start text-left">
              <div className="relative mb-4 inline-block origin-left -rotate-[5deg] sm:mb-5">
                <p
                  className="pointer-events-none font-[family-name:var(--font-fasthand)] text-[clamp(2.25rem,4vw,3.35rem)] leading-none text-[#6e645b]"
                  aria-hidden
                >
                  <span className="sr-only">My Journey</span>
                  <CalligraphySignature
                    text="My Journey"
                    color="#6e645b"
                    align="left"
                    trigger="mount"
                    delay={0.1}
                  />
                </p>
                <svg
                  viewBox="0 0 220 24"
                  fill="none"
                  className="pointer-events-none -mt-1 h-4 w-[170px] overflow-visible sm:h-5 sm:w-[215px]"
                  aria-hidden
                >
                  <motion.path
                    d="M4 17C54 8 118 4 214 9"
                    stroke={accent}
                    strokeWidth="2.8"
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
                              delay: 0.55,
                              ease: [0.22, 1, 0.36, 1],
                            },
                            opacity: { duration: 0.2, delay: 0.5 },
                          }
                    }
                  />
                </svg>
              </div>

              <MeltyText
                as="h1"
                className="text-left font-['Georgia','Times_New_Roman',Times,serif] text-[clamp(2.15rem,4.5vw,4.15rem)] font-normal tracking-[-0.025em] text-[#221f1c]"
                lineClassName="leading-[1.06] md:whitespace-nowrap"
                initialScaleX={1}
                initialScaleY={1.1}
                text={[
                  "A career isn\u2019t built in a",
                  [{ text: "single moment.", style: { color: accent } }],
                ]}
              />

              <div className="hero-copy-rise mt-6 flex max-w-[33rem] items-stretch gap-4 sm:mt-7">
                <span
                  className="w-[2.5px] shrink-0 rounded-full"
                  style={{ backgroundColor: accent }}
                  aria-hidden
                />
                <p className="font-[family-name:var(--font-open-sans)] text-[clamp(0.95rem,1.35vw,1.18rem)] leading-[1.6] font-normal text-[#3f3934]">
                  It&apos;s shaped by every responsibility taken, every
                  challenge encountered, and every opportunity to grow.
                </p>
              </div>
            </div>

            {/* Right column: pencil coconut palm illustration */}
            <div className="relative mx-auto flex w-full max-w-[320px] items-end justify-center md:mx-0 md:max-w-none md:justify-end">
              <Image
                src="/images/background-image/journey/01-Journey-Hero-Coconut-Palm.webp"
                alt=""
                width={1194}
                height={1317}
                priority
                className="relative z-10 h-auto w-full max-w-[320px] object-contain mix-blend-multiply select-none md:max-w-[340px] lg:max-w-[400px]"
                sizes="(max-width: 768px) 320px, (max-width: 1024px) 340px, 400px"
                aria-hidden
              />
            </div>
          </div>
        </section>

        <ExpandingHeroPhoto
          src="/images/_C9A8418.webp"
          alt="Souvagya Mohapatra"
          stageClassName="z-[2] bg-transparent !pt-2 lg:!pt-3"
          frameClassName="relative aspect-[8192/5464] w-[min(92vw,calc(74svh*1.499),1140px)] origin-center overflow-hidden rounded-[24px] shadow-[0_18px_50px_rgba(80,55,35,0.12)] will-change-transform sm:rounded-[28px] motion-reduce:w-[min(92vw,calc(62svh*1.499),960px)]"
          imageClassName="object-cover object-[50%_28%]"
          refreshPriority={2}
        />
      </div>

      <main>
        <JourneyIntroSection />

        <section className="relative z-20 px-6 pt-24 pb-20 sm:pt-28 lg:px-10 lg:pt-36 lg:pb-28">
          <div
            ref={timelineRef}
            className="relative mx-auto max-w-[1320px] overflow-visible pt-4 pb-20"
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

        <section className="relative hidden overflow-hidden bg-[#1c1c1c] px-6 py-16 text-white lg:px-10 lg:py-20 motion-reduce:block">
          <div className="pointer-events-none absolute inset-0" aria-hidden>
            <div className="absolute -top-40 -right-32 size-[34rem] rounded-full bg-[#111]" />
            <div className="absolute -bottom-48 -left-24 size-[32rem] rounded-full bg-black/50" />
            <div className="absolute top-1/3 right-[18%] size-72 rounded-full bg-white/[0.03]" />
          </div>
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