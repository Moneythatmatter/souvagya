"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { applySweepArcFrame } from "@/components/about/AboutPhilosophySection";
import {
  SplitJumpText,
  type TextSegment,
  type TrailItem,
  TrailNode,
} from "@/components/home/StoryScrollTrail";

gsap.registerPlugin(ScrollTrigger);

const accent = "#cc5500";
const BEAT_2_PROGRESS = 0.48;

// Leadership page Beat 1 trail (isolated: unique lead-* & non-dup photos + 4 certificates + 3 distinct celebrities including CM Mohan Yadav).
const LEADERSHIP_LEFT_TRAIL_ITEMS: TrailItem[] = [
  { kind: "img", src: "/images/trailing-images/lead-mohan-yadav-bouquet.webp", w: 1802, h: 1202, size: 255, laneY: 0.03 },
  { kind: "img", src: "/images/recognition-cert-doctorate.webp", w: 211, h: 281, size: 170, laneY: 0.09 },
  { kind: "img", src: "/images/trailing-images/lead-hotelier-2025-cover.webp", w: 1200, h: 1638, size: 175, laneY: 0.14 },
  { kind: "block", color: "#cc5500", size: 42, laneY: 0.12 },
  { kind: "img", src: "/images/trailing-images/lead-atal-award-plaque-2026.webp", w: 1086, h: 1448, size: 165, laneY: 0.06 },
  { kind: "img", src: "/images/recognition-cert-hotelier.webp", w: 270, h: 193, size: 225, laneY: 0.13 },
  { kind: "img", src: "/images/trailing-images/lead-colleague-laugh.webp", w: 1086, h: 724, size: 240, laneY: 0.02 },
  { kind: "img", src: "/images/trailing-images/lead-kadambini-cover.webp", w: 1200, h: 1441, size: 175, laneY: 0.11 },
  { kind: "img", src: "/images/recognition-cert-lifetime.webp", w: 177, h: 262, size: 135, laneY: 0.04 },
  { kind: "img", src: "/images/new-images/gallery-shah-rukh-khan.webp", w: 1549, h: 1986, size: 170, laneY: 0.05 },
  { kind: "img", src: "/images/new-images/gallery-kapil-dev.webp", w: 1600, h: 1200, size: 245, laneY: 0.11 },
  { kind: "img", src: "/images/recognition-cert-poets.webp", w: 215, h: 300, size: 165, laneY: 0.08 },
  { kind: "img", src: "/images/trailing-images/IMG-20191015-WA0179.webp", w: 1280, h: 854, size: 245, laneY: 0.15 },
];

// Leadership page Beat 2 trail (isolated: unique lead-* & non-dup photos + 3 distinct celebrities including Chandrababu Naidu).
const LEADERSHIP_RIGHT_TRAIL_ITEMS: TrailItem[] = [
  { kind: "img", src: "/images/trailing-images/lead-chandrababu-memento.webp", w: 1280, h: 853, size: 255, laneY: 0.04 },
  { kind: "img", src: "/images/new-images/Doorway.webp", w: 1086, h: 1448, size: 165, laneY: 0.14 },
  { kind: "block", color: "#cc5500", size: 42, laneY: 0.11 },
  { kind: "img", src: "/images/new-images/gallery-sachin-tendulkar.webp", w: 1218, h: 1132, size: 220, laneY: 0.07 },
  { kind: "img", src: "/images/trailing-images/lead-evening-duo.webp", w: 1280, h: 853, size: 240, laneY: 0.02 },
  { kind: "img", src: "/images/trailing-images/IMG-20191015-WA0195.webp", w: 1280, h: 854, size: 250, laneY: 0.13 },
  { kind: "img", src: "/images/trailing-images/lead-dignitary-group.webp", w: 1280, h: 960, size: 245, laneY: 0.12 },
  { kind: "img", src: "/images/trailing-images/IMG-20260827-WA0228.webp", w: 1202, h: 1600, size: 165, laneY: 0.04 },
  { kind: "img", src: "/images/trailing-images/IMG-20210822-WA0252.webp", w: 1024, h: 768, size: 240, laneY: 0.14 },
  { kind: "img", src: "/images/trailing-images/IMG_6260.webp", w: 6000, h: 4000, size: 260, laneY: 0.08 },
];

const ROLE_LINE_1: TextSegment[] = [
  { text: "Managing Director – South Asia" },
];

const ROLE_LINE_2: TextSegment[] = [
  { text: "(India, Nepal, Bhutan, Sri Lanka)" },
];

const ROLE_LINE_3: TextSegment[] = [
  { text: "Atmosphere Core" },
];

const LANDSCAPE_SEGMENTS: TextSegment[] = [
  { text: "Four countries. Distinct destinations. " },
  { text: "New opportunities", accent: true },
  { text: " to shape the hospitality landscape." },
];

function createInPlaceBeat(container: HTMLElement | null) {
  if (!container) return null;

  const chars = Array.from(container.querySelectorAll<HTMLElement>("[data-char]"));
  const rises = Array.from(container.querySelectorAll<HTMLElement>("[data-rise]"));
  if (chars.length === 0) return null;

  let shown = false;
  gsap.set(container, { opacity: 0, y: 0 });
  gsap.set(chars, { y: 36, opacity: 0 });
  if (rises.length > 0) gsap.set(rises, { y: 20, opacity: 0 });

  const show = () => {
    if (shown) return;
    shown = true;
    const targets = [container, ...rises, ...chars];
    gsap.killTweensOf(targets);
    gsap.set(container, { opacity: 1, y: 0 });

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

    if (rises.length > 0) {
      gsap.fromTo(
        rises,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          stagger: 0.14,
          ease: "power2.out",
          overwrite: true,
        },
      );
    }
  };

  const hide = (upward: boolean) => {
    if (!shown) return;
    shown = false;
    const targets = [container, ...rises, ...chars];
    gsap.killTweensOf(targets);
    gsap.to(container, {
      opacity: 0,
      y: upward ? -24 : 0,
      duration: 0.22,
      ease: "power2.out",
      onComplete: () => {
        if (!shown) {
          gsap.set(container, { y: 0 });
          gsap.set(chars, { y: 36, opacity: 0 });
          if (rises.length > 0) gsap.set(rises, { y: 20, opacity: 0 });
        }
      },
    });
  };

  return { show, hide };
}

export function LeadershipIntroSection() {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const mm = gsap.matchMedia();

    const setup = () => {
      const beat1El = stage.querySelector<HTMLElement>("[data-beat-1]");
      const beat2El = stage.querySelector<HTMLElement>("[data-beat-2]");
      const whiteFinish = stage.querySelector<HTMLElement>("[data-white-finish]");
      const leftEls = Array.from(
        stage.querySelectorAll<HTMLElement>("[data-left-arc]"),
      );
      const rightEls = Array.from(
        stage.querySelectorAll<HTMLElement>("[data-right-arc]"),
      );

      const beat1 = createInPlaceBeat(beat1El);
      const beat2 = createInPlaceBeat(beat2El);
      if (!beat1 || !beat2) return;

      let W = stage.offsetWidth;
      let H = stage.offsetHeight;
      const measure = () => {
        W = stage.offsetWidth;
        H = stage.offsetHeight;
      };

      if (whiteFinish) gsap.set(whiteFinish, { opacity: 0 });
      gsap.set([...leftEls, ...rightEls], {
        xPercent: -50,
        yPercent: -50,
        scale: 0,
        opacity: 0,
      });

      let beat1Active = false;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: () => {
          const p = tl.progress();
          const rect = stage.getBoundingClientRect();

          const inBeat1Window =
            p < BEAT_2_PROGRESS && rect.top <= window.innerHeight * 0.75;
          if (inBeat1Window) {
            if (!beat1Active) {
              beat1Active = true;
              beat1.show();
            }
          } else if (beat1Active) {
            beat1Active = false;
            beat1.hide(p >= BEAT_2_PROGRESS);
          }

          if (p >= BEAT_2_PROGRESS) {
            beat2.show();
          } else {
            beat2.hide(false);
          }
        },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 3.8)}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onRefresh: measure,
        },
      });

      tl.to({}, { duration: 1 }, 0);

      // Beat 1 trail: left-to-right sweep across viewport
      leftEls.forEach((el, i) => {
        const laneY = LEADERSHIP_LEFT_TRAIL_ITEMS[i]?.laneY ?? 0.08;
        const proxy = { p: 0 };
        tl.to(
          proxy,
          {
            p: 1,
            duration: 0.14,
            onUpdate: () => {
              applySweepArcFrame(el, proxy.p, laneY, 1, W, H);
            },
          },
          0.02 + i * 0.028,
        );
      });

      if (whiteFinish) {
        tl.to(
          whiteFinish,
          { opacity: 1, duration: 0.09, ease: "sine.inOut" },
          0.44,
        );
      }

      // Beat 2 trail: right-to-left sweep across lower half after Beat 2 enters
      rightEls.forEach((el, i) => {
        const laneY = LEADERSHIP_RIGHT_TRAIL_ITEMS[i]?.laneY ?? 0.08;
        const proxy = { p: 0 };
        tl.to(
          proxy,
          {
            p: 1,
            duration: 0.14,
            onUpdate: () => {
              applySweepArcFrame(el, proxy.p, laneY, -1, W, H);
            },
          },
          0.5 + i * 0.028,
        );
      });

      ScrollTrigger.create({
        trigger: stage,
        start: "top 75%",
        end: "bottom top",
        invalidateOnRefresh: true,
        refreshPriority: 1,
        onEnter: () => {
          if (tl.progress() < BEAT_2_PROGRESS && !beat1Active) {
            beat1Active = true;
            beat1.show();
          }
        },
        onEnterBack: () => {
          if (tl.progress() < BEAT_2_PROGRESS && !beat1Active) {
            beat1Active = true;
            beat1.show();
          }
        },
        onLeaveBack: () => {
          if (beat1Active) {
            beat1Active = false;
            beat1.hide(false);
          }
        },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    mm.add("(max-width: 639px)", () => setup());
    mm.add("(min-width: 640px)", () => setup());

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={stageRef}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-center overflow-hidden bg-[#e5e5e5] bg-cover bg-center bg-no-repeat px-6 pt-0 pb-[46svh] text-center sm:justify-start sm:pt-[11svh] sm:pb-0 lg:h-[100svh] lg:px-10 motion-reduce:block motion-reduce:h-auto motion-reduce:min-h-0 motion-reduce:py-20"
      style={{
        backgroundImage: "url('/images/background-image/about-bg.webp')",
      }}
    >
      <Image
        src="/images/background-image/leadership/03-OZEN-City-Hotel.webp"
        alt=""
        width={1774}
        height={887}
        className="pointer-events-none absolute inset-x-0 bottom-[12svh] sm:bottom-[-44%] z-[2] h-auto w-full object-cover object-bottom mix-blend-multiply select-none [mask-image:linear-gradient(to_bottom,transparent_0%,#000_20%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_20%)]"
        sizes="90vw"
        aria-hidden
      />

      {/* Crossfade to pure white for Beat 2 so unpinning flows into the white section below */}
      <div
        data-white-finish
        className="pointer-events-none absolute inset-0 z-[5] overflow-hidden bg-white opacity-0 motion-reduce:hidden"
        aria-hidden
      >
        <Image
          src="/images/background-image/leadership/04-Four-Destinations-Panorama.webp"
          alt=""
          width={2172}
          height={724}
          className="pointer-events-none absolute bottom-0 left-1/2 h-auto w-[185%] max-w-none -translate-x-1/2 object-cover object-bottom select-none sm:inset-x-0 sm:bottom-[-8%] sm:left-0 sm:w-full sm:translate-x-0"
          sizes="(max-width: 639px) 185vw, 100vw"
        />
      </div>

      {/* Trailing frames (Beat 1 left -> right, Beat 2 right -> left) */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden motion-reduce:hidden">
        <div className="relative h-full w-full translate-y-[2svh] sm:-translate-y-[12svh]">
          {LEADERSHIP_LEFT_TRAIL_ITEMS.map((item, i) => (
            <TrailNode key={`lead-left-${i}`} item={item} attr="data-left-arc" />
          ))}
          {LEADERSHIP_RIGHT_TRAIL_ITEMS.map((item, i) => (
            <TrailNode key={`lead-right-${i}`} item={item} attr="data-right-arc" />
          ))}
        </div>
      </div>

      {/* Beat 1: Name + Managing Director subtitle */}
      <div
        data-beat-1
        className="relative z-20 flex w-full max-w-5xl flex-col items-center justify-start px-2 motion-reduce:opacity-100"
      >
        <p
          data-rise
          className="text-[clamp(0.9rem,1.65vw,1.15rem)] font-semibold tracking-[0.14em] uppercase"
          style={{ color: accent }}
        >
          Dr. Souvagya Mohapatra
        </p>

        <h2
          data-gsap-reveal
          className="mt-3 flex w-full max-w-4xl flex-col items-center font-[family-name:var(--font-poppins)] text-[1.35rem]! leading-[1.22]! font-normal tracking-tight text-[#111] sm:text-[clamp(1.55rem,2.75vw,2.5rem)]! sm:leading-[1.2]!"
        >
          <span className="block sm:whitespace-nowrap">
            <SplitJumpText segments={ROLE_LINE_1} />
          </span>
          <span className="mt-1.5 block text-[0.62em] font-normal tracking-normal text-[#4a4a4a] sm:mt-2 sm:text-[clamp(1.05rem,1.55vw,1.4rem)] sm:whitespace-nowrap">
            <SplitJumpText segments={ROLE_LINE_2} />
          </span>
          <span className="mt-1.5 block text-[0.86em] font-normal tracking-tight text-[#111] sm:mt-2 sm:text-[clamp(1.3rem,2.1vw,2rem)] sm:whitespace-nowrap">
            <SplitJumpText segments={ROLE_LINE_3} />
          </span>
        </h2>
      </div>

      {/* Beat 2: In-place transition to Four countries statement */}
      <div
        data-beat-2
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-start px-6 pt-[16svh] text-center sm:pt-[15svh] motion-reduce:static motion-reduce:pointer-events-auto motion-reduce:mt-16 motion-reduce:bg-white motion-reduce:py-10"
      >
        <h2
          data-gsap-reveal
          className="max-w-[28ch] font-[family-name:var(--font-poppins)] text-[clamp(1.35rem,2.7vw,2.55rem)] font-normal leading-[1.22] tracking-tight text-[#1a1a1a]"
        >
          <SplitJumpText segments={LANDSCAPE_SEGMENTS} />
        </h2>
      </div>
    </section>
  );
}
