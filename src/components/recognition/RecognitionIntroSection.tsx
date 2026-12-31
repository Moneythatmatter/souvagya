"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { applySweepArcFrame } from "@/components/about/AboutPhilosophySection";
import {
  BASE_RIGHT_TRAIL_ITEMS as RIGHT_TRAIL_ITEMS,
  RECOGNITION_LEFT_TRAIL_ITEMS as LEFT_TRAIL_ITEMS,
  SplitJumpText,
  type TextSegment,
  TrailNode,
} from "@/components/home/StoryScrollTrail";

gsap.registerPlugin(ScrollTrigger);

const accent = "#cc5500";
const BEAT_2_PROGRESS = 0.48;

const HERO_SUB_SEGMENTS: TextSegment[] = [
  {
    text: "A collection of recognitions, professional milestones, and conversations from a career spanning more than three decades.",
  },
];

const JOURNEY_MOMENTS_SEGMENTS: TextSegment[] = [
  { text: "Some moments mark what we've achieved. Others remind us " },
  { text: "why the journey matters.", accent: true },
];

function createIntroBeat(container: HTMLElement | null) {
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

export function RecognitionIntroSection() {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const mm = gsap.matchMedia();

    const setup = (isMobile: boolean) => {
      const beat1El = stage.querySelector<HTMLElement>("[data-beat-1]");
      const beat2El = stage.querySelector<HTMLElement>("[data-beat-2]");
      const whiteFinish = stage.querySelector<HTMLElement>("[data-white-finish]");
      const leftEls = Array.from(
        stage.querySelectorAll<HTMLElement>("[data-left-arc]"),
      );
      const rightEls = Array.from(
        stage.querySelectorAll<HTMLElement>("[data-right-arc]"),
      );

      const beat1 = createIntroBeat(beat1El);
      const beat2 = createIntroBeat(beat2El);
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
          end: () => `+=${Math.round(window.innerHeight * 2.5)}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onRefresh: measure,
        },
      });

      tl.to({}, { duration: 1 }, 0);

      // Beat 1 trail: left-to-right sweep on tablet/desktop
      if (!isMobile) {
        leftEls.forEach((el, i) => {
          const laneY = LEFT_TRAIL_ITEMS[i]?.laneY ?? 0.08;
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
      }

      if (whiteFinish) {
        tl.to(
          whiteFinish,
          { opacity: 1, duration: 0.09, ease: "sine.inOut" },
          0.44,
        );
      }

      // Beat 2 trail: right-to-left sweep across lower half running cleanly until unpin
      rightEls.forEach((el, i) => {
        const laneY = RIGHT_TRAIL_ITEMS[i]?.laneY ?? 0.08;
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
          0.5 + i * 0.036,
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

    mm.add("(max-width: 639px)", () => setup(true));
    mm.add("(min-width: 640px)", () => setup(false));

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={stageRef}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-start overflow-hidden bg-[#e5e5e5] bg-cover bg-center bg-no-repeat px-6 pt-[15svh] text-center sm:pt-[14svh] lg:h-[100svh] lg:px-10 motion-reduce:block motion-reduce:h-auto motion-reduce:min-h-0 motion-reduce:py-20"
      style={{
        backgroundImage: "url('/images/background-image/about-bg.webp')",
      }}
    >
      <Image
        src="/images/background-image/recognition/03-Coastal-Hospitality-Panorama.webp"
        alt=""
        width={2167}
        height={726}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-auto w-full object-cover object-bottom mix-blend-multiply select-none [mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)]"
        sizes="100vw"
        aria-hidden
      />

      {/* Crossfade to pure white for Beat 2 */}
      <div
        data-white-finish
        className="pointer-events-none absolute inset-0 z-[5] bg-white opacity-0 motion-reduce:hidden"
        aria-hidden
      />

      {/* Trailing frames */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden motion-reduce:hidden">
        {LEFT_TRAIL_ITEMS.map((item, i) => (
          <TrailNode key={`rec-left-${i}`} item={item} attr="data-left-arc" />
        ))}
        {RIGHT_TRAIL_ITEMS.map((item, i) => (
          <TrailNode key={`rec-right-${i}`} item={item} attr="data-right-arc" />
        ))}
      </div>

      {/* Beat 1: Hero subtitle */}
      <div
        data-beat-1
        className="relative z-20 flex w-full max-w-4xl flex-col items-center justify-start px-2 motion-reduce:opacity-100"
      >
        <h2
          data-gsap-reveal
          className="max-w-[28ch] font-[family-name:var(--font-poppins)] text-[clamp(1.35rem,2.7vw,2.55rem)] font-normal leading-[1.22] tracking-tight text-[#1a1a1a]"
        >
          <SplitJumpText segments={HERO_SUB_SEGMENTS} />
        </h2>
      </div>

      {/* Beat 2: Journey of moments */}
      <div
        data-beat-2
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-start px-6 pt-[12svh] text-center sm:pt-[11svh] motion-reduce:static motion-reduce:pointer-events-auto motion-reduce:mt-16 motion-reduce:bg-white motion-reduce:py-10"
      >
        <p
          data-rise
          className="font-[family-name:var(--font-fasthand)] text-[clamp(1.5rem,2.6vw,2rem)] leading-tight"
          style={{ color: accent }}
        >
          a journey of moments
        </p>

        <h2
          data-gsap-reveal
          className="mt-3 max-w-[30ch] font-[family-name:var(--font-poppins)] text-[clamp(1.35rem,2.65vw,2.5rem)] font-normal leading-[1.15] tracking-tight text-[#111] sm:mt-4"
        >
          <SplitJumpText segments={JOURNEY_MOMENTS_SEGMENTS} />
        </h2>

        <p
          data-rise
          className="mt-4 max-w-[36rem] text-[clamp(0.95rem,1.4vw,1.1rem)] leading-[1.55] text-[#666]"
        >
          From an important academic distinction to industry recognition and
          conversations about hospitality&apos;s future, these are some of the
          moments along the way.
        </p>
      </div>
    </section>
  );
}
