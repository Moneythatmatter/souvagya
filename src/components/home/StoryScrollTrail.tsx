"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Fragment, useEffect, useRef } from "react";
import { HotelKeyTag } from "./HotelKeyTag";

gsap.registerPlugin(ScrollTrigger);

// === EASY TUNING KNOBS ===
const SCROLL_HEIGHT_MULTIPLIER = 4.2; // Total pinned scroll length in viewport heights (larger = slower)
const RING_RADIUS_RATIO = 0.5; // Circular image ring radius as fraction of min(width, height)
const LETTER_START_Y = 36; // Positive CSS Y = starts below baseline (bottom), jumps upward, and settles back down (px)
const LETTER_BOUNCE_OVERSHOOT = 2.1; // Back-ease strength (how much letters dip past 0 and come back up)
const LETTER_STAGGER_AMOUNT = 0.32; // Total seconds across all letters when a full sentence fires
const BEAT_2_PROGRESS = 0.34; // Scroll progress (0-1) when Beat 2 replaces Beat 1
const BEAT_3_PROGRESS = 0.64; // Scroll progress (0-1) when Beat 3 replaces Beat 2
const BG_COLORS = {
  start: "#FBF3EC", // Matches top of MyStorySection
  mid: "#FBF3EC",
  end: "#FBF3EC", // Matches JourneySection right below
};

export type TrailItem =
  | { kind: "img"; src: string; w: number; h: number; size: number; laneY?: number }
  | { kind: "block"; color: string; size: number; laneY?: number };

// Phase 1: Clean full-bleed frames gliding in from the left edge below Beat 1 text.
export const LEFT_TRAIL_ITEMS: TrailItem[] = [
  { kind: "img", src: "/images/trailing-images/1F2A9324.JPG", w: 6000, h: 4000, size: 265, laneY: 0.03 },
  { kind: "img", src: "/images/recognition-cert-doctorate.png", w: 211, h: 281, size: 170, laneY: 0.09 },
  { kind: "img", src: "/images/trailing-images/hotelier-india-cover-lighting.webp", w: 1141, h: 1378, size: 175, laneY: 0.14 },
  { kind: "block", color: "#cc5500", size: 42, laneY: 0.12 },
  { kind: "img", src: "/images/trailing-images/IMG-20191003-WA0278.jpg", w: 1280, h: 960, size: 250, laneY: 0.06 },
  { kind: "img", src: "/images/recognition-cert-hotelier.png", w: 270, h: 193, size: 225, laneY: 0.13 },
  { kind: "img", src: "/images/trailing-images/IMG-20191017-WA0239.jpg", w: 854, h: 1280, size: 165, laneY: 0.02 },
  { kind: "img", src: "/images/trailing-images/20260123_145158.jpg", w: 4000, h: 3000, size: 245, laneY: 0.11 },
  { kind: "img", src: "/images/recognition-cert-lifetime.png", w: 148, h: 276, size: 135, laneY: 0.04 },
  { kind: "img", src: "/images/trailing-images/group-selfie-lighting.webp", w: 941, h: 1672, size: 145, laneY: 0.05 },
  { kind: "img", src: "/images/trailing-images/IMG-20191015-WA0175.jpg", w: 1280, h: 854, size: 255, laneY: 0.11 },
  { kind: "img", src: "/images/recognition-cert-poets.png", w: 215, h: 300, size: 165, laneY: 0.08 },
  { kind: "img", src: "/images/trailing-images/IMG-20191014-WA0380.jpg", w: 1280, h: 959, size: 235, laneY: 0.04 },
  { kind: "img", src: "/images/trailing-images/IMG-20191015-WA0179.jpg", w: 1280, h: 854, size: 245, laneY: 0.15 },
  { kind: "img", src: "/images/trailing-images/IMG_5957 - Copy.JPG", w: 6000, h: 4000, size: 255, laneY: 0.07 },
];

// Phase 2: Smaller circular frames popping sequentially around the center text.
export const RING_ITEMS: TrailItem[] = [
  { kind: "img", src: "/images/trailing-images/DSC_8107 - Copy.JPG", w: 6048, h: 4024, size: 118 },
  { kind: "block", color: "#d98a4e", size: 42 },
  { kind: "img", src: "/images/trailing-images/IMG-20200229-WA0290.jpg", w: 720, h: 960, size: 88 },
  { kind: "img", src: "/images/trailing-images/IMG-20191015-WA0182.jpg", w: 1280, h: 854, size: 110 },
  { kind: "img", src: "/images/trailing-images/IMG-20260713-WA0166(1).jpg", w: 905, h: 989, size: 86 },
  { kind: "block", color: "#cc5500", size: 32 },
  { kind: "img", src: "/images/trailing-images/three-person-selfie-lighting.webp", w: 940, h: 1673, size: 82 },
  { kind: "img", src: "/images/trailing-images/IMG_6260.JPG", w: 6000, h: 4000, size: 124 },
  { kind: "img", src: "/images/trailing-images/IMG-20260827-WA0228.jpg", w: 1202, h: 1600, size: 96 },
  { kind: "block", color: "#8c6d53", size: 38 },
  { kind: "img", src: "/images/trailing-images/IMG-20191015-WA0195.jpg", w: 1280, h: 854, size: 108 },
  { kind: "img", src: "/images/trailing-images/IMG-20191017-WA0235.jpg", w: 1280, h: 854, size: 114 },
  { kind: "img", src: "/images/trailing-images/hotelier-india-cover-lighting.webp", w: 1141, h: 1378, size: 94 },
  { kind: "block", color: "#a67c52", size: 34 },
  { kind: "img", src: "/images/trailing-images/IMG-20210822-WA0252.jpg", w: 1024, h: 768, size: 116 },
  { kind: "img", src: "/images/trailing-images/IMG-20191017-WA0239.jpg", w: 854, h: 1280, size: 82 },
];

const itemWidth = (size: number) =>
  `clamp(${Math.round(size * 0.5)}px, ${(size / 14.4).toFixed(2)}vw, ${size}px)`;

export function TrailNode({ item, attr }: { item: TrailItem; attr: string }) {
  const props = { [attr]: "" } as Record<string, string>;
  return (
    <div
      {...props}
      className="pointer-events-none absolute top-1/2 left-1/2 z-10 opacity-0 will-change-transform"
      style={{ width: itemWidth(item.size) }}
    >
      {item.kind === "img" ? (
        <Image
          src={item.src}
          alt=""
          width={item.w}
          height={item.h}
          sizes={`${item.size}px`}
          className="h-auto w-full select-none object-cover shadow-[0_8px_22px_rgba(0,0,0,0.1)]"
          draggable={false}
        />
      ) : (
        <div className="aspect-square w-full" style={{ backgroundColor: item.color }} />
      )}
    </div>
  );
}

const textBase =
  "font-['Times_New_Roman',Times,serif] text-[#1a1a1a] text-center font-medium leading-[1.18] tracking-tight text-[clamp(1.45rem,2.8vw,3.25rem)]";

export type TextSegment = {
  text: string;
  italic?: boolean;
  bold?: boolean;
  accent?: boolean;
};

export function SplitJumpText({ segments }: { segments: TextSegment[] }) {
  return (
    <>
      {segments.map((seg, segIdx) => {
        const tokens = seg.text.split(/(\s+)/);
        const content = tokens.map((token, tokenIdx) => {
          if (/^\s+$/.test(token)) {
            return <Fragment key={`${segIdx}-sp-${tokenIdx}`}> </Fragment>;
          }
          return (
            <span
              key={`${segIdx}-w-${tokenIdx}`}
              className="inline-block whitespace-nowrap"
            >
              {Array.from(token).map((ch, charIdx) => (
                <span
                  key={`${segIdx}-w-${tokenIdx}-c-${charIdx}`}
                  data-char
                  className="inline-block will-change-transform"
                >
                  {ch}
                </span>
              ))}
            </span>
          );
        });

        if (seg.italic) {
          return (
            <em key={segIdx} className="italic text-[#cc5500]">
              {content}
            </em>
          );
        }
        if (seg.bold) {
          return (
            <strong key={segIdx} className="font-bold text-[#2a2a2a]">
              {content}
            </strong>
          );
        }
        if (seg.accent) {
          return (
            <span key={segIdx} className="text-[#cc5500]">
              {content}
            </span>
          );
        }
        return <Fragment key={segIdx}>{content}</Fragment>;
      })}
    </>
  );
}

const COPY1_SEGMENTS: TextSegment[] = [
  {
    text: "Over 32 years, my journey has taken me from hotel operations to hospitality leadership across four countries.",
  },
];

const COPY2_SEGMENTS: TextSegment[] = [
  { text: "Recognised with an " },
  { text: "Honorary Doctorate from ICFAI University, Sikkim", italic: true },
];

const COPY3_SEGMENTS: TextSegment[] = [
  { text: "I continue to contribute to the industry that has shaped my life." },
];

const Eyebrow = ({ className = "" }: { className?: string }) => (
  <p
    className={`text-center font-[family-name:var(--font-poppins)] text-xs uppercase tracking-[0.2em] text-[#777] md:text-sm ${className}`}
  >
    32+ years in hospitality. <br className="block md:hidden" /> still looking ahead.
  </p>
);

export default function StoryScrollTrail() {
  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      const stage = root.querySelector<HTMLElement>("[data-stage]")!;
      const [b1, b2, b3] = Array.from(root.querySelectorAll<HTMLElement>("[data-beat]"));
      const b2Chars = Array.from(b2.querySelectorAll<HTMLElement>("[data-char]"));
      const b3Chars = Array.from(b3.querySelectorAll<HTMLElement>("[data-char]"));
      const keyTag = b3.querySelector<HTMLElement>("[data-keytag]");
      const arcEls = Array.from(root.querySelectorAll<HTMLElement>("[data-arc]"));
      const ringEls = Array.from(root.querySelectorAll<HTMLElement>("[data-ring]"));

      let W = 0;
      let H = 0;
      const measure = () => {
        W = stage.offsetWidth;
        H = stage.offsetHeight;
      };
      measure();

      gsap.set(root, { backgroundColor: BG_COLORS.start });
      gsap.set([...arcEls, ...ringEls], {
        xPercent: -50,
        yPercent: -50,
        scale: 0,
        opacity: 0,
      });
      gsap.set([b2, b3], { opacity: 0 });
      gsap.set([...b2Chars, ...b3Chars], { y: LETTER_START_Y, opacity: 0 });
      if (keyTag) gsap.set(keyTag, { y: 24, opacity: 0 });

      const pop = (el: HTMLElement, p: number, x: number, y: number) => {
        const k = Math.sin(Math.PI * p); // 0 -> 1 -> 0
        gsap.set(el, { x, y, scale: k, opacity: k > 0.04 ? 1 : k * 25 });
      };

      let currentBeat = 0;

      const fireSentenceJump = (chars: HTMLElement[]) => {
        gsap.fromTo(
          chars,
          { y: LETTER_START_Y, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.48,
            stagger: { amount: LETTER_STAGGER_AMOUNT, from: "start" },
            ease: `back.out(${LETTER_BOUNCE_OVERSHOOT})`,
            overwrite: true,
          },
        );
      };

      const switchBeat = (nextBeat: number) => {
        if (nextBeat === currentBeat) return;
        currentBeat = nextBeat;

        gsap.killTweensOf([b1, b2, b3, ...b2Chars, ...b3Chars, keyTag]);

        if (nextBeat === 0) {
          gsap.to([b2, b3], { opacity: 0, duration: 0.25, ease: "power2.out" });
          gsap.to(b1, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" });
          return;
        }

        if (nextBeat === 1) {
          gsap.to(b1, { opacity: 0, y: -24, duration: 0.3, ease: "power2.in" });
          gsap.to(b3, { opacity: 0, duration: 0.22, ease: "power2.out" });
          gsap.set(b2, { opacity: 1 });
          fireSentenceJump(b2Chars);
          return;
        }

        // nextBeat === 2: stay in the exact same center spot, swap Beat 2 -> Beat 3 cleanly
        gsap.to([b1, b2], { opacity: 0, duration: 0.22, ease: "power2.out" });
        gsap.set(b3, { opacity: 1 });
        fireSentenceJump(b3Chars);
        if (keyTag) {
          gsap.fromTo(
            keyTag,
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.45, delay: 0.2, ease: "power2.out" },
          );
        }
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${window.innerHeight * SCROLL_HEIGHT_MULTIPLIER}`,
          pin: true,
          scrub: 0.85,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onRefresh: measure,
          onUpdate: (self) => {
            const p = self.progress;
            const nextBeat =
              p >= BEAT_3_PROGRESS ? 2 : p >= BEAT_2_PROGRESS ? 1 : 0;
            switchBeat(nextBeat);
          },
        },
      });

      // Continuous smooth background interpolation from #FBF3EC -> #FCF6F0 -> #FBF3EC
      tl.to(root, { backgroundColor: BG_COLORS.mid, duration: 4.0, ease: "sine.inOut" }, 0.6)
        .to(root, { backgroundColor: BG_COLORS.end, duration: 4.2, ease: "sine.inOut" }, 4.6);

      // Phase 1: Bigger frames enter from the left edge below Beat 1 text and sweep across
      arcEls.forEach((el, i) => {
        const laneY = LEFT_TRAIL_ITEMS[i]?.laneY ?? 0.08;
        const proxy = { p: 0 };
        tl.to(
          proxy,
          {
            p: 1,
            duration: 2.0,
            onUpdate: () => {
              const p = proxy.p;
              const x = (-0.58 + 1.1 * p) * W;
              const y = (laneY + Math.sin(Math.PI * p) * 0.14) * H;
              const scale = 0.72 + 0.28 * Math.sin(Math.PI * p);
              const opacity = Math.min(1, p * 20, (1 - p) * 20);
              gsap.set(el, { x, y, scale, opacity });
            },
          },
          i * 0.15,
        );
      });

      // Phase 2: 16 smaller frames distributed evenly around a circular trail popping in and out
      const n = ringEls.length;
      ringEls.forEach((el, i) => {
        const startAngle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        const radiusJitter = 0.94 + (i % 3) * 0.05;
        const proxy = { p: 0 };
        tl.to(
          proxy,
          {
            p: 1,
            duration: 1.85,
            onUpdate: () => {
              const r = Math.min(W, H) * RING_RADIUS_RATIO * radiusJitter;
              const a = startAngle + proxy.p * 0.55;
              pop(el, proxy.p, Math.cos(a) * r, Math.sin(a) * r);
            },
          },
          3.75 + i * 0.29,
        );
      });

      tl.to({}, { duration: 0.6 }, 9.4); // hold final beat briefly

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={rootRef} className="relative bg-[#FBF3EC]">
      {/* Animated stage */}
      <div
        data-stage
        className="relative h-[100svh] w-full overflow-hidden motion-reduce:hidden"
      >
        <Image
          src="/images/background-image/left-hospitality-section.webp"
          alt=""
          width={1536}
          height={1024}
          className="pointer-events-none absolute bottom-0 left-0 z-0 w-[clamp(245px,50vw,500px)] opacity-100 select-none [mask-image:radial-gradient(ellipse_92%_92%_at_bottom_left,#000_55%,transparent_96%)] [-webkit-mask-image:radial-gradient(ellipse_92%_92%_at_bottom_left,#000_55%,transparent_96%)]"
          sizes="(max-width: 768px) 250px, 500px"
          aria-hidden
        />
        <Image
          src="/images/background-image/right-hospitality-section.webp"
          alt=""
          width={1536}
          height={1024}
          className="pointer-events-none absolute right-0 bottom-0 z-0 w-[clamp(320px,52vw,740px)] opacity-100 select-none [mask-image:radial-gradient(ellipse_92%_92%_at_bottom_right,#000_55%,transparent_96%)] [-webkit-mask-image:radial-gradient(ellipse_92%_92%_at_bottom_right,#000_55%,transparent_96%)]"
          sizes="(max-width: 768px) 340px, 740px"
          aria-hidden
        />

        {LEFT_TRAIL_ITEMS.map((item, i) => (
          <TrailNode key={`arc-${i}`} item={item} attr="data-arc" />
        ))}
        {RING_ITEMS.map((item, i) => (
          <TrailNode key={`ring-${i}`} item={item} attr="data-ring" />
        ))}

        {/* Beat 1: Eyebrow + first sentence */}
        <div
          data-beat
          className="absolute inset-0 z-20 flex flex-col items-center justify-start px-6 pt-[12svh] will-change-transform sm:pt-[14svh]"
        >
          <Eyebrow className="mb-5 md:mb-6" />
          <h2
            data-gsap-reveal
            className={`${textBase} max-w-[24ch] md:max-w-[30ch]`}
          >
            <SplitJumpText segments={COPY1_SEGMENTS} />
          </h2>
        </div>

        {/* Beat 2: Centered text block 1 during circular trail */}
        <div
          data-beat
          className="absolute inset-0 z-20 flex items-center justify-center px-6 opacity-0 will-change-transform"
        >
          <p className={`${textBase} max-w-[20ch] md:max-w-[24ch]`}>
            <SplitJumpText segments={COPY2_SEGMENTS} />
          </p>
        </div>

        {/* Beat 3: Centered text block 2 replacing Beat 2 at the exact same spot */}
        <div
          data-beat
          className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 opacity-0 will-change-transform"
        >
          <p className={`${textBase} max-w-[18ch] md:max-w-[22ch]`}>
            <SplitJumpText segments={COPY3_SEGMENTS} />
          </p>
          <div data-keytag className="will-change-transform">
            <HotelKeyTag className="mt-8 h-20 w-auto !mix-blend-normal" />
          </div>
        </div>
      </div>

      {/* Reduced-motion fallback: static block */}
      <div className="hidden px-6 py-24 text-center motion-reduce:block">
        <Eyebrow className="mb-6" />
        <p className={`${textBase} mx-auto max-w-[34ch]`}>
          <SplitJumpText segments={COPY1_SEGMENTS} />{" "}
          <SplitJumpText segments={COPY2_SEGMENTS} />{" "}
          <SplitJumpText segments={COPY3_SEGMENTS} />
        </p>
        <HotelKeyTag className="mx-auto mt-8 h-20 w-auto !mix-blend-normal" />
      </div>
    </section>
  );
}
