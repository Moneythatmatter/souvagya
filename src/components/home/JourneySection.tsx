"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CSSProperties } from "react";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";
import { MeltyText } from "@/components/shared/MeltyText";
import { TimelineScrollCurve } from "@/components/shared/TimelineScrollCurve";
import {
  FIGMA_CURVE_POINTS,
  FIGMA_CURVE_VIEWBOX,
  sampleFigmaCurveX,
} from "./journeyCurveData";

gsap.registerPlugin(ScrollTrigger);

const accent = "#cc5500";
const ROW_HEIGHT = 540;
const SPINE = 48;

const chapters = [
  {
    years: "1994",
    title: "The first chapter",
    place: "MAYFAIR Puri",
    body: "Hotel operations laid the foundation: understanding the guest, supporting the team, and learning how a hotel works.",
    image: "/images/home-journey-1994.png",
    imageAlt: "Coastal hotel in Puri",
    imageWidth: 553,
    imageHeight: 369,
  },
  {
    years: "1995–1997",
    title: "Growing into responsibility",
    place: "MAYFAIR Rourkela",
    body: "Greater responsibility brought a closer understanding of people, service, and everyday hotel performance.",
    image: "/images/home-journey-1995.png",
    imageAlt: "Hotel reception desk",
    imageWidth: 528,
    imageHeight: 352,
  },
  {
    years: "1997–2000",
    title: "A wider perspective",
    place: "MAYFAIR Hotels & Resorts",
    body: "Management roles across Darjeeling, Rourkela, and Bhubaneswar broadened his experience across properties and destinations.",
    image: "/images/home-journey-1997.png",
    imageAlt: "Three destination hotels",
    imageWidth: 601,
    imageHeight: 240,
  },
  {
    years: "2000–2005",
    title: "Leading a hotel",
    place: "MAYFAIR Lagoon",
    body: "As General Manager, he brought the whole picture together: teams, guest experiences, and business performance.",
    image: "/images/home-journey-2000.png",
    imageAlt: "Lagoon resort with a pool",
    imageWidth: 646,
    imageHeight: 323,
  },
  {
    years: "2005–2010",
    title: "Thinking beyond one property",
    place: "MAYFAIR Hotels & Resorts",
    body: "Advanced from Vice President — Sales & Marketing to Executive Vice President — Business Planning & Development, driving growth and strategy.",
    image: "/images/home-journey-2005.png",
    imageAlt: "Hotel growth planning",
    imageWidth: 648,
    imageHeight: 324,
  },
  {
    years: "2010–2020",
    title: "Helping lead the group",
    place: "MAYFAIR Hotels & Resorts",
    body: "As Chief Operating Officer and later Executive Director, operational experience met broader business leadership.",
    image: "/images/home-journey-2010.png",
    imageAlt: "Leadership meeting",
    imageWidth: 667,
    imageHeight: 257,
  },
  {
    years: "2021–Present",
    title: "Opening a regional chapter",
    place: "Atmosphere Core",
    body: "Leading the group’s business across India, Nepal, Bhutan, and Sri Lanka.",
    image: "/images/home-journey-2021.png",
    imageAlt: "Regional expansion across South Asia",
    imageWidth: 628,
    imageHeight: 314,
  },
];

type Point = { x: number; y: number };

type Anchor = Point & { left: number; right: number; top: number; bottom: number };

/** Smooth curve through every point, so the bends have no corner. */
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

function buildFigmaDesktopCurve(anchors: Anchor[], width: number) {
  if (anchors.length === 0) return { d: "", dots: [] as Point[] };

  const startY = anchors[0].y;
  const endY = anchors[anchors.length - 1].y;
  const spanY = Math.max(1, endY - startY);

  const figmaStartY = FIGMA_CURVE_POINTS[0].y;
  const figmaSpanY =
    FIGMA_CURVE_POINTS[FIGMA_CURVE_POINTS.length - 1].y - figmaStartY;

  const scaleX = Math.min(width * 0.74, 840) / FIGMA_CURVE_VIEWBOX.width;
  const scaleY = spanY / figmaSpanY;
  const offsetX = (width - FIGMA_CURVE_VIEWBOX.width * scaleX) / 2;

  const d = smoothSpline(
    FIGMA_CURVE_POINTS.map((pt) => ({
      x: offsetX + pt.x * scaleX,
      y: startY + (pt.y - figmaStartY) * scaleY,
    })),
  );

  // Place each milestone dot directly on the Figma curve at that row's illustration height.
  const dots = anchors.map((anchor) => {
    const figmaY = figmaStartY + (anchor.y - startY) / scaleY;
    return {
      x: offsetX + sampleFigmaCurveX(figmaY) * scaleX,
      y: anchor.y,
    };
  });

  return { d, dots };
}

type Box = { top: number; bottom: number };

function buildMobilePath(
  anchors: Point[],
  copyBoxes: Box[],
  imageBoxes: Box[],
  width: number,
) {
  if (anchors.length === 0) return "";

  const knots: Point[] = [];
  const rightEdge = width + 10;

  for (let i = 0; i < anchors.length; i++) {
    const a = anchors[i];
    const copy = copyBoxes[i];
    const img = imageBoxes[i];
    knots.push({ x: a.x, y: a.y });

    if (copy) {
      knots.push({ x: rightEdge, y: copy.bottom + 12 });
    }

    const b = anchors[i + 1];
    if (b && img) {
      const nextCopy = copyBoxes[i + 1];
      const nextImg = imageBoxes[i + 1];
      const gapY = nextCopy
        ? (img.bottom + nextCopy.top) * 0.5
        : nextImg
          ? (img.bottom + nextImg.top) * 0.5
          : img.bottom + 32;
      knots.push({ x: width * 0.46, y: gapY });
    } else if (!b && img) {
      knots.push({ x: width * 0.62, y: img.bottom + 28 });
    }
  }

  return smoothSpline(knots);
}

function ChapterCopy({
  years,
  title,
  place,
  body,
  copyRef,
}: (typeof chapters)[number] & {
  copyRef: (node: HTMLDivElement | null) => void;
}) {
  return (
    <div ref={copyRef} className="w-full max-w-[28rem] text-left">
      <p
        data-journey-reveal
        className="font-inter text-[43.6px] leading-none tracking-tight lg:text-[2.75rem] font-semibold"
        style={{ color: accent }}
      >
        {years}
      </p>
      <h3
        data-gsap-reveal
        data-journey-reveal
        className="mt-4 text-[33.69px] font-semibold text-[#111] sm:text-2xl"
      >
        {title}
      </h3>
      <p
        data-journey-reveal
        className="mt-2 text-[24.75px] font-medium tracking-[0.06em] text-[#292827] uppercase"
      >
        {place}
      </p>
      <p
        data-journey-reveal
        className="mt-5 max-w-[26rem] text-[22px] leading-[1.4] font-normal text-[#777]"
      >
        {body}
      </p>
    </div>
  );
}

function ChapterIllustration({
  chapter,
  imageRef,
}: {
  chapter: (typeof chapters)[number];
  imageRef: (node: HTMLDivElement | null) => void;
}) {
  return (
    <div ref={imageRef} className="mx-auto w-[min(72vw,490px)] lg:mx-0">
      <div data-journey-reveal className="will-change-transform">
        <Image
          src={chapter.image}
          alt={chapter.imageAlt}
          width={chapter.imageWidth}
          height={chapter.imageHeight}
          className="h-auto w-full object-contain"
          sizes="420px"
        />
      </div>
    </div>
  );
}

function ChapterRow({
  chapter,
  imageOnLeft,
  imageRef,
  copyRef,
}: {
  chapter: (typeof chapters)[number];
  imageOnLeft: boolean;
  imageRef: (node: HTMLDivElement | null) => void;
  copyRef: (node: HTMLDivElement | null) => void;
}) {
  return (
    <article
      data-journey-row
      className="grid items-center gap-8 py-10 lg:min-h-[var(--journey-row-h)] lg:grid-cols-[minmax(0,1fr)_var(--journey-spine)_minmax(0,1fr)] lg:items-start lg:gap-x-12 lg:py-0 lg:pt-2"
      style={
        {
          "--journey-row-h": `${ROW_HEIGHT}px`,
          "--journey-spine": `${SPINE}px`,
        } as CSSProperties
      }
    >
      {imageOnLeft ? (
        <>
          <div className="order-2 flex justify-center lg:order-none lg:col-start-1 lg:justify-end lg:pr-2">
            <ChapterIllustration chapter={chapter} imageRef={imageRef} />
          </div>
          <div className="hidden lg:col-start-2 lg:block" aria-hidden />
          <div className="order-1 flex justify-center lg:order-none lg:col-start-3 lg:justify-start lg:pl-2 lg:pt-1">
            <ChapterCopy {...chapter} copyRef={copyRef} />
          </div>
        </>
      ) : (
        <>
          <div className="flex justify-center lg:col-start-1 lg:justify-end lg:pr-2 lg:pt-1">
            <ChapterCopy {...chapter} copyRef={copyRef} />
          </div>
          <div className="hidden lg:col-start-2 lg:block" aria-hidden />
          <div className="flex justify-center lg:col-start-3 lg:justify-start lg:pl-2">
            <ChapterIllustration chapter={chapter} imageRef={imageRef} />
          </div>
        </>
      )}
    </article>
  );
}

export function JourneySection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);
  const copyRefs = useRef<(HTMLDivElement | null)[]>([]);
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
    if (!timeline) {
      setCurve({ d: "", dots: [], width: 0, height: 0 });
      return;
    }

    const bounds = timeline.getBoundingClientRect();

    if (window.innerWidth < 1024) {
      const mobileDots: Point[] = [];
      const copyBoxes: Box[] = [];
      const imageBoxes: Box[] = [];

      chapters.forEach((_, index) => {
        const image = imageRefs.current[index];
        const copy = copyRefs.current[index];
        if (!image || !copy) return;

        const imgRect = image.getBoundingClientRect();
        const copyRect = copy.getBoundingClientRect();

        imageBoxes.push({
          top: imgRect.top - bounds.top,
          bottom: imgRect.bottom - bounds.top,
        });
        copyBoxes.push({
          top: copyRect.top - bounds.top,
          bottom: copyRect.bottom - bounds.top,
        });

        mobileDots.push({
          x: bounds.width * 0.88,
          y: copyRect.top - bounds.top - 16,
        });
      });

      setCurve({
        d: buildMobilePath(mobileDots, copyBoxes, imageBoxes, bounds.width),
        dots: mobileDots,
        width: bounds.width,
        height: bounds.height,
      });
      return;
    }

    const anchors: Anchor[] = [];

    chapters.forEach((_, index) => {
      const image = imageRefs.current[index];
      if (!image) return;
      const rect = image.getBoundingClientRect();
      const imageOnLeft = index % 2 === 0;
      const x = imageOnLeft
        ? rect.left + rect.width * 0.62 - bounds.left
        : rect.left + rect.width * 0.38 - bounds.left;
      const y = rect.bottom - bounds.top + 10;
      anchors.push({
        x,
        y,
        left: rect.left - bounds.left,
        right: rect.right - bounds.left,
        top: rect.top - bounds.top,
        bottom: rect.bottom - bounds.top,
      });
    });

    const { d, dots } = buildFigmaDesktopCurve(anchors, bounds.width);

    setCurve({
      d,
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
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure]);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const rows = Array.from(
      timeline.querySelectorAll<HTMLElement>("[data-journey-row]"),
    );
    if (rows.length === 0) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      rows.forEach((row) => {
        const items = row.querySelectorAll<HTMLElement>("[data-journey-reveal]");
        gsap.set(items, { y: 0, opacity: 1 });
      });
      return;
    }

    const ctx = gsap.context(() => {
      rows.forEach((row) => {
        const items = Array.from(
          row.querySelectorAll<HTMLElement>("[data-journey-reveal]"),
        );
        if (items.length === 0) return;

        gsap.fromTo(
          items,
          { y: 52, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.08,
            ease: "power3.out",
            clearProps: "transform",
            scrollTrigger: {
              trigger: row,
              start: "top 82%",
              once: true,
            },
          },
        );
      });
    }, timeline);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="my-journey"
      className="relative overflow-x-clip border-t border-[#efefef] bg-[#FAF9F9] px-6 py-16 lg:px-10 lg:py-20"
    >
      <Image
        src="/images/background-image/04-Story-Heritage-Hotel.webp"
        alt=""
        width={1200}
        height={1310}
        className="pointer-events-none absolute top-10 left-0 z-0 hidden w-[clamp(120px,15vw,220px)] opacity-100 mix-blend-multiply select-none md:block"
        sizes="(max-width: 768px) 0px, 220px"
        aria-hidden
      />
      <Image
        src="/images/background-image/05-Story-Garden-Veranda.webp"
        alt=""
        width={1240}
        height={1269}
        className="pointer-events-none absolute top-10 right-0 z-0 hidden w-[clamp(120px,15vw,220px)] opacity-100 mix-blend-multiply select-none md:block"
        sizes="(max-width: 768px) 0px, 220px"
        aria-hidden
      />

      <header className="relative z-10 mx-auto mb-10 max-w-[1400px] text-center lg:mb-14">
        <p
          className="mb-6 font-[family-name:var(--font-fasthand)] text-[clamp(3rem,12vw,76px)] leading-none text-[#e4e4e4] opacity-35 lg:mb-10"
          aria-hidden
        >
          <CalligraphySignature text="Journey" align="center" />
        </p>
        <MeltyText
          text="A career. Chapter by chapter."
          className="-mt-4 text-[58px] leading-[1.05] font-semibold tracking-tight text-[#111]"
        />
      </header>

      <div className="relative z-10 mx-auto mb-12 max-w-4xl lg:mb-16">
        <Image
          src="/images/background-image/06-Journey-Hospitality-Panorama.webp"
          alt=""
          width={1983}
          height={793}
          className="pointer-events-none h-auto w-full opacity-100 mix-blend-multiply select-none"
          sizes="(max-width: 768px) 92vw, 896px"
          aria-hidden
        />
      </div>

      <div
        ref={timelineRef}
        className="relative mx-auto max-w-6xl overflow-visible pb-16"
        style={
          {
            "--journey-row-h": `${ROW_HEIGHT}px`,
            "--journey-spine": `${SPINE}px`,
          } as CSSProperties
        }
      >
        <TimelineScrollCurve
          containerRef={timelineRef}
          d={curve.d}
          dots={curve.dots}
          width={curve.width}
          height={curve.height}
          color={accent}
          showOnMobile
        />

        <div className="relative z-10 flex flex-col">
          {chapters.map((chapter, index) => (
            <ChapterRow
              key={chapter.years}
              chapter={chapter}
              imageOnLeft={index % 2 === 0}
              imageRef={(node) => {
                imageRefs.current[index] = node;
              }}
              copyRef={(node) => {
                copyRefs.current[index] = node;
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}