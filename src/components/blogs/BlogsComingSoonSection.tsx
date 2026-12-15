"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  applySweepArcFrame,
  LEFT_TRAIL_ITEMS,
} from "@/components/about/AboutPhilosophySection";
import {
  SplitJumpText,
  type TextSegment,
  TrailNode,
} from "@/components/home/StoryScrollTrail";
import { ArrowLinkCTA } from "@/components/shared/ArrowLinkCTA";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";

gsap.registerPlugin(ScrollTrigger);

const accent = "#cc5500";
const BEAT_2_PROGRESS = 0.46;

const INTRO_NOTES_SEGMENTS: TextSegment[] = [
  {
    text: "Notes, essays, and observations drawn from more than three decades across hotel operations, regional growth, and destination building.",
  },
];

const COMING_SOON_SEGMENTS: TextSegment[] = [
  { text: "New stories are " },
  { text: "on the way.", accent: true },
];

function createBeatController(
  container: HTMLElement | null,
  onToggle?: (active: boolean) => void,
) {
  if (!container) return null;

  const chars = Array.from(container.querySelectorAll<HTMLElement>("[data-char]"));
  const rises = Array.from(container.querySelectorAll<HTMLElement>("[data-rise]"));
  if (chars.length === 0) return null;

  let shown = false;
  gsap.set(container, { opacity: 0, y: 0 });
  gsap.set(chars, { y: 36, opacity: 0 });
  if (rises.length > 0) gsap.set(rises, { y: 24, opacity: 0 });

  const show = () => {
    if (shown) return;
    shown = true;
    container.style.pointerEvents = "auto";
    onToggle?.(true);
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
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.52,
          stagger: 0.1,
          ease: "power2.out",
          overwrite: true,
        },
      );
    }
  };

  const hide = (upward: boolean) => {
    if (!shown) return;
    shown = false;
    container.style.pointerEvents = "none";
    onToggle?.(false);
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
          if (rises.length > 0) gsap.set(rises, { y: 24, opacity: 0 });
        }
      },
    });
  };

  return { show, hide };
}

export function BlogsComingSoonSection() {
  const stageRef = useRef<HTMLElement>(null);
  const [beat2Active, setBeat2Active] = useState(false);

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

      const beat1 = createBeatController(beat1El);
      const beat2 = createBeatController(beat2El, setBeat2Active);
      if (!beat1 || !beat2) return;

      let W = stage.offsetWidth;
      let H = stage.offsetHeight;
      const measure = () => {
        W = stage.offsetWidth;
        H = stage.offsetHeight;
      };

      if (whiteFinish) gsap.set(whiteFinish, { opacity: 0 });
      if (beat2El) beat2El.style.pointerEvents = "none";
      gsap.set(leftEls, {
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
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onRefresh: measure,
        },
      });

      tl.to({}, { duration: 1 }, 0);

      // Left-to-right image sweep underneath Beat 1 (desktop/tablet)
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
          0.42,
        );
      }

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
        backgroundImage: "url('/images/background-image/about-bg.png')",
      }}
    >
      {/* Crossfade to pure white for Beat 2 */}
      <div
        data-white-finish
        className="pointer-events-none absolute inset-0 bg-white opacity-0 motion-reduce:hidden"
        aria-hidden
      />

      {/* Beat 1 trailing frames */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden motion-reduce:hidden">
        {LEFT_TRAIL_ITEMS.map((item, i) => (
          <TrailNode key={`blog-left-${i}`} item={item} attr="data-left-arc" />
        ))}
      </div>

      {/* Beat 1: Editorial subtitle */}
      <div
        data-beat-1
        className="relative z-20 flex w-full max-w-4xl flex-col items-center justify-start px-2 motion-reduce:opacity-100"
      >
        <h2
          data-gsap-reveal
          className="max-w-[28ch] font-[family-name:var(--font-poppins)] text-[clamp(1.35rem,2.7vw,2.5rem)] font-semibold leading-[1.24] tracking-tight text-[#1a1a1a]"
        >
          <SplitJumpText segments={INTRO_NOTES_SEGMENTS} />
        </h2>
      </div>

      {/* Beat 2: Coming soon card in-place */}
      <div
        data-beat-2
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6 py-12 text-center motion-reduce:static motion-reduce:pointer-events-auto motion-reduce:mt-16 motion-reduce:bg-white motion-reduce:py-10"
      >
        <div className="mx-auto w-full max-w-4xl">
          <div className="relative overflow-hidden rounded-2xl border border-[#e8e8e8] bg-[#f8f8f8] px-6 py-12 text-center sm:px-12 lg:py-16">
            <p
              data-rise
              className="pointer-events-none font-[family-name:var(--font-fasthand)] text-[clamp(2.25rem,5.5vw,3.75rem)] leading-none text-[#c8c8c8] opacity-40"
              aria-hidden
            >
              <CalligraphySignature
                text="coming soon"
                align="center"
                trigger="manual"
                active={beat2Active}
                delay={0.15}
              />
            </p>

            <p
              data-rise
              className="mt-4 text-[11px] font-medium tracking-[0.2em] uppercase sm:text-[12px]"
              style={{ color: accent }}
            >
              Journal &amp; Articles
            </p>

            <h2
              data-gsap-reveal
              className="mt-4 font-[family-name:var(--font-poppins)] text-[clamp(1.65rem,3.4vw,2.65rem)] font-semibold leading-[1.15] tracking-tight text-[#111]"
            >
              <SplitJumpText segments={COMING_SOON_SEGMENTS} />
            </h2>

            <p
              data-rise
              className="mx-auto mt-5 max-w-xl text-[16px] leading-[1.65] text-[#666] sm:text-[18px]"
            >
              No articles have been published here yet. Reflections on
              hospitality leadership, destinations across South Asia, and
              industry milestones will be shared here soon.
            </p>

            <div
              data-rise
              className="mt-8 flex flex-wrap items-center justify-center gap-8 sm:mt-10"
            >
              <Link
                href="/my-journey"
                className="inline-flex items-center gap-1.5 border-b border-[#bdbdbd] pb-0.5 text-[16px] font-medium text-[#333] transition-colors hover:border-[#cc5500] hover:text-[#cc5500]"
              >
                Explore My Journey
                <span aria-hidden className="text-[12px]">
                  ↗
                </span>
              </Link>
              <ArrowLinkCTA
                href="/contact"
                label="Let's connect"
                className="inline-flex text-[16px] font-medium"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
