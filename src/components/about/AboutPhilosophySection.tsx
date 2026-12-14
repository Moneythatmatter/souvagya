"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  SplitJumpText,
  type TextSegment,
  type TrailItem,
  TrailNode,
} from "@/components/home/StoryScrollTrail";

gsap.registerPlugin(ScrollTrigger);

const accent = "#cc5500";

export const PHILOSOPHY_BEAT_1: TextSegment[] = [
  { text: "It was never just about " },
  { text: "managing hotels.", accent: true },
  { text: " It was about understanding what makes them work." },
];

export const PHILOSOPHY_BEAT_2: TextSegment[] = [
  {
    text: "From The Oberoi Group to MAYFAIR and Atmosphere Core, each chapter brought a new perspective on",
  },
];

// Beat 1 trail: images entering from the left edge and sweeping right
const LEFT_TRAIL_ITEMS: TrailItem[] = [
  { kind: "img", src: "/images/trailing-images/1F2A9324.JPG", w: 6000, h: 4000, size: 265, laneY: 0.03 },
  { kind: "img", src: "/images/trailing-images/hotelier-india-cover-lighting.webp", w: 1141, h: 1378, size: 175, laneY: 0.14 },
  { kind: "block", color: "#cc5500", size: 42, laneY: 0.12 },
  { kind: "img", src: "/images/trailing-images/IMG-20191003-WA0278.jpg", w: 1280, h: 960, size: 250, laneY: 0.08 },
  { kind: "img", src: "/images/trailing-images/IMG-20191017-WA0239.jpg", w: 854, h: 1280, size: 165, laneY: 0.02 },
  { kind: "img", src: "/images/trailing-images/20260123_145158.jpg", w: 4000, h: 3000, size: 245, laneY: 0.13 },
  { kind: "img", src: "/images/trailing-images/group-selfie-lighting.webp", w: 941, h: 1672, size: 145, laneY: 0.05 },
  { kind: "img", src: "/images/trailing-images/IMG-20191015-WA0175.jpg", w: 1280, h: 854, size: 255, laneY: 0.11 },
  { kind: "img", src: "/images/trailing-images/IMG-20191014-WA0380.jpg", w: 1280, h: 959, size: 235, laneY: 0.04 },
  { kind: "img", src: "/images/trailing-images/IMG-20191015-WA0179.jpg", w: 1280, h: 854, size: 245, laneY: 0.15 },
  { kind: "img", src: "/images/trailing-images/IMG_5957 - Copy.JPG", w: 6000, h: 4000, size: 255, laneY: 0.07 },
];

// Beat 2 trail: images entering from the right edge and sweeping left
export const RIGHT_TRAIL_ITEMS: TrailItem[] = [
  { kind: "img", src: "/images/trailing-images/DSC_8107 - Copy.JPG", w: 6048, h: 4024, size: 265, laneY: 0.04 },
  { kind: "img", src: "/images/trailing-images/three-person-selfie-lighting.webp", w: 940, h: 1673, size: 145, laneY: 0.14 },
  { kind: "block", color: "#cc5500", size: 42, laneY: 0.11 },
  { kind: "img", src: "/images/trailing-images/IMG-20191015-WA0182.jpg", w: 1280, h: 854, size: 245, laneY: 0.07 },
  { kind: "img", src: "/images/trailing-images/IMG-20200229-WA0290.jpg", w: 720, h: 960, size: 170, laneY: 0.02 },
  { kind: "img", src: "/images/trailing-images/IMG-20191015-WA0195.jpg", w: 1280, h: 854, size: 250, laneY: 0.13 },
  { kind: "img", src: "/images/trailing-images/IMG-20260713-WA0166(1).jpg", w: 905, h: 989, size: 195, laneY: 0.05 },
  { kind: "img", src: "/images/trailing-images/IMG-20191017-WA0235.jpg", w: 1280, h: 854, size: 245, laneY: 0.12 },
  { kind: "img", src: "/images/trailing-images/IMG-20260827-WA0228.jpg", w: 1202, h: 1600, size: 165, laneY: 0.04 },
  { kind: "img", src: "/images/trailing-images/IMG-20210822-WA0252.jpg", w: 1024, h: 768, size: 240, laneY: 0.14 },
  { kind: "img", src: "/images/trailing-images/IMG_6260.JPG", w: 6000, h: 4000, size: 260, laneY: 0.08 },
];

export function applySweepArcFrame(
  el: HTMLElement,
  p: number,
  laneY: number,
  direction: 1 | -1,
  W: number,
  H: number,
) {
  const isMobile = W < 640;
  const x = direction * (-0.58 + 1.1 * p) * W;
  // Pull mobile arc closer under the top copy instead of sinking into the lower half
  const y = isMobile
    ? (laneY * 0.65 - 0.1 + Math.sin(Math.PI * p) * 0.08) * H
    : (laneY + Math.sin(Math.PI * p) * 0.14) * H;
  const scale = (isMobile ? 0.92 : 0.72) + 0.28 * Math.sin(Math.PI * p);
  const opacity = Math.min(1, p * 4.5, (1 - p) * 3.2);
  gsap.set(el, { x, y, scale, opacity });
}

type TrailBandProps = {
  items: TrailItem[];
  direction: 1 | -1;
  segments: TextSegment[];
  subtitle?: string;
  as?: "h2" | "p";
  headingClassName: string;
  topPaddingClassName?: string;
};

function PhilosophyTrailBand({
  items,
  direction,
  segments,
  subtitle,
  as = "p",
  headingClassName,
  topPaddingClassName = "pt-[16svh] sm:pt-[15svh]",
}: TrailBandProps) {
  const bandRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const band = bandRef.current;
    if (!band) return;

    const copyBlock = band.querySelector<HTMLElement>("[data-band-copy]");
    const chars = copyBlock
      ? Array.from(copyBlock.querySelectorAll<HTMLElement>("[data-char]"))
      : [];
    const subEl = copyBlock?.querySelector<HTMLElement>("[data-band-sub]") ?? null;
    const arcEls = Array.from(band.querySelectorAll<HTMLElement>("[data-arc]"));

    if (!copyBlock || chars.length === 0) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const mm = gsap.matchMedia();
    mm.add("(min-width: 640px)", () => {
      let W = band.offsetWidth;
      let H = band.offsetHeight;
      const measure = () => {
        W = band.offsetWidth;
        H = band.offsetHeight;
      };

      gsap.set(arcEls, {
        xPercent: -50,
        yPercent: -50,
        scale: 0,
        opacity: 0,
      });
      gsap.set(chars, { y: 36, opacity: 0 });
      if (subEl) gsap.set(subEl, { y: 20, opacity: 0 });

      let textShown = false;

      const showText = () => {
        if (textShown) return;
        textShown = true;
        const targets = subEl ? [subEl, ...chars] : chars;
        gsap.killTweensOf(targets);
        gsap.fromTo(
          chars,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.48,
            stagger: { amount: 0.36, from: "start" },
            ease: "back.out(2.1)",
            overwrite: true,
          },
        );
        if (subEl) {
          gsap.fromTo(
            subEl,
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.48,
              delay: 0.2,
              ease: "power2.out",
              overwrite: true,
            },
          );
        }
      };

      const resetText = () => {
        if (!textShown) return;
        textShown = false;
        const targets = subEl ? [subEl, ...chars] : chars;
        gsap.killTweensOf(targets);
        gsap.set(chars, { y: 36, opacity: 0 });
        if (subEl) gsap.set(subEl, { y: 20, opacity: 0 });
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: band,
          start: "top top",
          end: () => `+=${window.innerHeight * 2.1}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 2,
          onRefresh: measure,
        },
      });

      const step = 0.32;
      const duration = 2.0;
      arcEls.forEach((el, i) => {
        const laneY = items[i]?.laneY ?? 0.08;
        const proxy = { p: 0 };
        tl.to(
          proxy,
          {
            p: 1,
            duration,
            onUpdate: () => {
              applySweepArcFrame(el, proxy.p, laneY, direction, W, H);
            },
          },
          i * step,
        );
      });

      const endAt = Math.max(0, (arcEls.length - 1) * step) + duration;
      tl.to({}, { duration: 0.45 }, endAt);

      ScrollTrigger.create({
        trigger: band,
        start: "top 75%",
        end: "bottom top",
        invalidateOnRefresh: true,
        refreshPriority: 2,
        onEnter: showText,
        onEnterBack: showText,
      });

      ScrollTrigger.create({
        trigger: band,
        start: "top 92%",
        invalidateOnRefresh: true,
        refreshPriority: 2,
        onLeaveBack: resetText,
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    });

    return () => mm.revert();
  }, [direction, items]);

  const Tag = as;

  return (
    <section
      ref={bandRef}
      className="relative isolate hidden h-[100svh] overflow-hidden bg-[#e5e5e5] bg-cover bg-center bg-no-repeat sm:block motion-reduce:block motion-reduce:h-auto motion-reduce:py-24"
      style={{
        backgroundImage: "url('/images/background-image/about-bg.png')",
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-[#e5e5e5] to-transparent"
        aria-hidden
      />

      <div className="relative h-full w-full overflow-hidden motion-reduce:hidden">
        {items.map((item, i) => (
          <TrailNode key={`trail-${direction}-${i}`} item={item} attr="data-arc" />
        ))}

        <div
          data-band-copy
          className={`relative z-20 flex h-full flex-col items-center justify-start px-6 text-center ${topPaddingClassName}`}
        >
          <Tag className={headingClassName}>
            <SplitJumpText segments={segments} />
          </Tag>
          {subtitle ? (
            <p
              data-band-sub
              className="mt-4 font-[family-name:var(--font-fasthand)] text-[clamp(2rem,6vw,3.1rem)] leading-tight"
              style={{ color: accent }}
            >
              {subtitle}
            </p>
          ) : null}
        </div>
      </div>

      {/* Reduced-motion fallback */}
      <div className="relative z-20 hidden px-6 text-center motion-reduce:block">
        <Tag className={`mx-auto ${headingClassName}`}>
          <SplitJumpText segments={segments} />
        </Tag>
        {subtitle ? (
          <p
            className="mt-6 font-[family-name:var(--font-fasthand)] text-[clamp(2.25rem,7vw,3.25rem)] leading-tight"
            style={{ color: accent }}
          >
            {subtitle}
          </p>
        ) : null}
      </div>

      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-[#e5e5e5] to-transparent"
        aria-hidden
      />
    </section>
  );
}

export function AboutPhilosophySection() {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const imageBox = stage.querySelector<HTMLElement>("[data-philosophy-expand]");
    if (!imageBox) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.set(imageBox, { scale: 1, y: 0 });

      const measureTarget = () => {
        const stageW = stage.offsetWidth;
        const stageH = stage.offsetHeight;
        const imgW = Math.max(1, imageBox.offsetWidth);
        const imgH = Math.max(1, imageBox.offsetHeight);

        let topInStage = 0;
        let el: HTMLElement | null = imageBox;
        while (el && el !== stage) {
          topInStage += el.offsetTop;
          el = el.offsetParent as HTMLElement | null;
        }

        const scale = Math.max(stageW / imgW, stageH / imgH) * 1.02;
        const y = stageH / 2 - (topInStage + imgH / 2);
        return { scale, y };
      };

      const photoTl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${window.innerHeight * 1.4}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 3,
        },
      });

      photoTl
        .to(
          imageBox,
          {
            scale: () => measureTarget().scale,
            y: () => measureTarget().y,
            force3D: true,
            duration: 0.65,
            ease: "sine.inOut",
          },
          0.2,
        )
        .to({}, { duration: 0.15 }, 0.85);

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, stage);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        ref={stageRef}
        className="relative isolate flex min-h-[100svh] flex-col items-center justify-start overflow-hidden bg-[#ebebeb] pt-6 lg:h-[100svh] lg:pt-8 motion-reduce:h-auto motion-reduce:min-h-0 motion-reduce:pb-12"
      >
        <div className="relative z-10 flex w-full flex-1 items-start justify-center px-4 sm:px-6 lg:px-10 motion-reduce:flex-none">
          <div
            data-philosophy-expand
            className="relative h-[min(72svh,640px)] w-[min(95vw,1320px)] origin-center overflow-hidden will-change-transform motion-reduce:h-[min(60svh,520px)]"
          >
            <Image
              src="/images/about/awardImage.JPG"
              alt="Souvagya Mohapatra at a FICCI event in Odisha"
              fill
              priority
              className="object-cover object-top"
              sizes="100vw"
            />
          </div>
        </div>
      </section>

      {/* Section 1: Images sweep from left edge to right; unpins into Section 2 (AboutGroundUpSection) */}
      <PhilosophyTrailBand
        items={LEFT_TRAIL_ITEMS}
        direction={1}
        as="h2"
        segments={PHILOSOPHY_BEAT_1}
        headingClassName="max-w-[28ch] font-[family-name:var(--font-poppins)] text-[clamp(1.55rem,3.3vw,3rem)] font-semibold leading-[1.22] tracking-tight text-[#111]"
      />

      {/* Reduced-motion fallback for Beat 2 (animated inside AboutGroundUpSection in normal motion) */}
      <section
        className="hidden bg-[#e5e5e5] bg-cover bg-center bg-no-repeat px-6 py-16 text-center motion-reduce:block"
        style={{
          backgroundImage: "url('/images/background-image/about-bg.png')",
        }}
      >
        <div className="mx-auto max-w-3xl">
          <p className="text-[clamp(1.35rem,2.7vw,2.5rem)] leading-snug text-[#444]">
            <SplitJumpText segments={PHILOSOPHY_BEAT_2} />
          </p>
          <p
            className="mt-6 font-[family-name:var(--font-fasthand)] text-[clamp(2.25rem,7vw,3.25rem)] leading-tight"
            style={{ color: accent }}
          >
            People, Places And Hospitality.
          </p>
        </div>
      </section>
    </>
  );
}
