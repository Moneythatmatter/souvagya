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

// About page Beat 1 trail (isolated: 4 unique phil-* photos + 4 certificates + 3 distinct celebrities).
const ABOUT_LEFT_TRAIL_ITEMS: TrailItem[] = [
  { kind: "img", src: "/images/new-images/gallery-amitabh-jaya-bachchan.webp", w: 1600, h: 1142, size: 245, laneY: 0.03 },
  { kind: "img", src: "/images/recognition-cert-doctorate.webp", w: 211, h: 281, size: 170, laneY: 0.09 },
  { kind: "img", src: "/images/new-images/gallery-baba-ramdev.webp", w: 1600, h: 1167, size: 240, laneY: 0.14 },
  { kind: "block", color: "#cc5500", size: 42, laneY: 0.12 },
  { kind: "img", src: "/images/trailing-images/phil-leaders-conversation.webp", w: 1600, h: 1067, size: 255, laneY: 0.06 },
  { kind: "img", src: "/images/recognition-cert-hotelier.webp", w: 270, h: 193, size: 225, laneY: 0.13 },
  { kind: "img", src: "/images/new-images/gallery-dharmendra-pradhan-award.webp", w: 1968, h: 1501, size: 245, laneY: 0.02 },
  { kind: "img", src: "/images/recognition-cert-lifetime.webp", w: 177, h: 262, size: 135, laneY: 0.04 },
  { kind: "img", src: "/images/trailing-images/phil-networking-portrait.webp", w: 1600, h: 1067, size: 240, laneY: 0.05 },
  { kind: "img", src: "/images/recognition-cert-poets.webp", w: 215, h: 300, size: 165, laneY: 0.08 },
  { kind: "img", src: "/images/trailing-images/phil-jury-group-courtyard.webp", w: 1600, h: 1067, size: 250, laneY: 0.04 },
  { kind: "img", src: "/images/trailing-images/phil-ficci-odisha-panel.webp", w: 1280, h: 854, size: 245, laneY: 0.15 },
];

// About page Beat 2 trail (isolated: unique trail-* & non-dup photos + 3 distinct celebrities including Chandrababu Naidu).
export const ABOUT_RIGHT_TRAIL_ITEMS: TrailItem[] = [
  { kind: "img", src: "/images/new-images/Meeting.webp", w: 1254, h: 1254, size: 205, laneY: 0.04 },
  { kind: "img", src: "/images/trailing-images/trail-chandrababu-naidu-felicitation.webp", w: 1600, h: 1067, size: 245, laneY: 0.14 },
  { kind: "block", color: "#cc5500", size: 42, laneY: 0.11 },
  { kind: "img", src: "/images/trailing-images/IMG-20191015-WA0182.webp", w: 1280, h: 854, size: 245, laneY: 0.07 },
  { kind: "img", src: "/images/new-images/gallery-mohan-charan-majhi.webp", w: 1280, h: 853, size: 245, laneY: 0.02 },
  { kind: "img", src: "/images/trailing-images/IMG-20191017-WA0235.webp", w: 1280, h: 854, size: 245, laneY: 0.12 },
  { kind: "img", src: "/images/trailing-images/trail-atmosphere-core-debut.webp", w: 1600, h: 1066, size: 255, laneY: 0.14 },
  { kind: "img", src: "/images/trailing-images/trail-esg-summit-2026-portrait.webp", w: 1066, h: 1600, size: 170, laneY: 0.08 },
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
  backdropImage?: { src: string; width: number; height: number };
};

function PhilosophyTrailBand({
  items,
  direction,
  segments,
  subtitle,
  as = "p",
  headingClassName,
  topPaddingClassName = "pt-[16svh] sm:pt-[15svh]",
  backdropImage,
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
        backgroundImage: "url('/images/background-image/about-bg.webp')",
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-[#e5e5e5] to-transparent"
        aria-hidden
      />

      {backdropImage ? (
        <Image
          src={backdropImage.src}
          alt=""
          width={backdropImage.width}
          height={backdropImage.height}
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-auto w-full object-cover object-bottom mix-blend-multiply select-none"
          sizes="100vw"
          aria-hidden
        />
      ) : null}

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
  return (
    <>
      {/* Section 1: Images sweep from left edge to right; unpins into Section 2 (AboutGroundUpSection) */}
      <PhilosophyTrailBand
        items={ABOUT_LEFT_TRAIL_ITEMS}
        direction={1}
        as="h2"
        segments={PHILOSOPHY_BEAT_1}
        headingClassName="max-w-[28ch] font-[family-name:var(--font-poppins)] text-[clamp(1.55rem,3.3vw,3rem)] font-normal! leading-[1.22] tracking-tight text-[#111]"
        backdropImage={{
          src: "/images/new-background-images/01-Beachfront-Resort-and-Palms.webp",
          width: 2146,
          height: 732,
        }}
      />

      {/* Reduced-motion fallback for Beat 2 (animated inside AboutGroundUpSection in normal motion) */}
      <section
        className="relative hidden overflow-hidden bg-[#e5e5e5] bg-cover bg-center bg-no-repeat px-6 py-16 text-center motion-reduce:block"
        style={{
          backgroundImage: "url('/images/background-image/about-bg.webp')",
        }}
      >
        <Image
          src="/images/new-background-images/02-City-Hotel-and-Reflecting-Pool.webp"
          alt=""
          width={1942}
          height={809}
          className="pointer-events-none absolute bottom-0 left-0 z-0 h-auto w-[95%] max-w-[960px] object-contain object-left-bottom opacity-70 mix-blend-multiply select-none [mask-image:linear-gradient(to_right,#000_78%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_right,#000_78%,transparent_100%)] sm:w-[78%] lg:w-[68%] xl:w-[64%]"
          sizes="(max-width: 1024px) 95vw, 66vw"
          aria-hidden
        />
        <div className="relative z-10 mx-auto max-w-3xl">
          <p className="font-['Times_New_Roman',Times,serif] text-[clamp(1.35rem,2.7vw,2.5rem)] leading-snug text-[#444]">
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
