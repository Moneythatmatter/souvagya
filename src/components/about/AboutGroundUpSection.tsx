"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  SplitJumpText,
  type TextSegment,
} from "@/components/home/StoryScrollTrail";
import { createInkBuffer, renderOrangeInkClouds } from "./orangeInkCanvas";

gsap.registerPlugin(ScrollTrigger);

const BEAT_ENTER_PROGRESS = 0.2;
const BEAT_EXIT_PROGRESS = 0.48;
const INK_START_PROGRESS = 0.62;
const INK_SPAN_PROGRESS = 0.22;

const GROUND_UP_STATEMENT: TextSegment[] = [
  {
    text: "Along the way, he gained experience across operations, marketing, business development and leadership, building an understanding of hospitality ",
  },
  {
    text: "from the ground up.",
    italic: true,
  },
];

export function AboutGroundUpSection({ accent }: { accent: string }) {
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!outer || !stage || !canvas) return;

    const grid = stage.querySelector<HTMLElement>("[data-groundup-grid]");
    const topBlend = stage.querySelector<HTMLElement>("[data-top-blend]");
    const beat = stage.querySelector<HTMLElement>("[data-groundup-beat]");
    const chars = beat
      ? Array.from(beat.querySelectorAll<HTMLElement>("[data-char]"))
      : [];
    const orangeFinish = stage.querySelector<HTMLElement>("[data-orange-finish]");
    const thirtyWrap = stage.querySelector<HTMLElement>("[data-thirty-stage]");
    const thirtyPortrait = stage.querySelector<HTMLElement>("[data-thirty-portrait]");
    const thirtyParallax = stage.querySelector<HTMLElement>("[data-thirty-parallax]");

    if (!grid || !beat || chars.length === 0 || !thirtyWrap) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx2d = canvas.getContext("2d");
    const inkBuffer = createInkBuffer();
    if (!ctx2d || !inkBuffer) return;

    let cssW = stage.clientWidth;
    let cssH = stage.clientHeight;
    let progress = 0;
    let rafId = 0;
    let isVisible = false;

    const resizeCanvas = () => {
      cssW = Math.max(1, stage.clientWidth);
      cssH = Math.max(1, stage.clientHeight);
      canvas.width = cssW;
      canvas.height = cssH;
    };

    resizeCanvas();
    const ro = new ResizeObserver(resizeCanvas);
    ro.observe(stage);

    const drawCurrentFrame = (now: number) => {
      const inkProgress = (progress - INK_START_PROGRESS) / INK_SPAN_PROGRESS;
      renderOrangeInkClouds({
        ctx2d,
        buffer: inkBuffer,
        w: cssW,
        h: cssH,
        inkProgress,
        timeMs: now,
      });
    };

    const tick = (now: number) => {
      drawCurrentFrame(now);
      if (isVisible) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const startLoop = () => {
      if (!rafId && isVisible) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const visibilityObserver = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          startLoop();
        } else if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
      },
      { rootMargin: "200px 0px" },
    );
    visibilityObserver.observe(stage);
    drawCurrentFrame(performance.now());

    const gsapCtx = gsap.context(() => {
      gsap.set(beat, { opacity: 0, y: 0 });
      gsap.set(chars, { y: 36, opacity: 0 });
      if (orangeFinish) gsap.set(orangeFinish, { opacity: 0 });
      gsap.set(thirtyWrap, { opacity: 0, y: 22 });
      if (thirtyPortrait) gsap.set(thirtyPortrait, { y: 68, opacity: 0, scale: 0.94 });

      let beatShown = false;

      const showBeat = () => {
        if (beatShown) return;
        beatShown = true;
        gsap.killTweensOf([beat, ...chars]);
        gsap.set(beat, { opacity: 1, y: 0 });
        gsap.fromTo(
          chars,
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.48,
            stagger: { amount: 0.38, from: "start" },
            ease: "back.out(2.1)",
            overwrite: true,
          },
        );
      };

      const hideBeat = (upward: boolean) => {
        if (!beatShown) return;
        beatShown = false;
        gsap.killTweensOf([beat, ...chars]);
        gsap.to(beat, {
          opacity: 0,
          y: upward ? -24 : 0,
          duration: 0.28,
          ease: "power2.out",
          onComplete: () => {
            if (!beatShown) {
              gsap.set(beat, { y: 0 });
              gsap.set(chars, { y: 36, opacity: 0 });
            }
          },
        });
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${window.innerHeight * 2.6}`,
          pin: true,
          scrub: 0.3,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onUpdate: (self) => {
            progress = self.progress;
            const inBeatWindow =
              progress >= BEAT_ENTER_PROGRESS && progress < BEAT_EXIT_PROGRESS;
            if (inBeatWindow) {
              showBeat();
            } else {
              hideBeat(progress >= BEAT_EXIT_PROGRESS);
            }
          },
        },
      });

      // Stage 1 (0 -> 0.20): Fade/lift out the 2-column grid & OZEN image
      tl.to(grid, { y: -44, opacity: 0, duration: 0.2, ease: "power2.in" }, 0);
      if (topBlend) {
        tl.to(topBlend, { opacity: 0, duration: 0.14, ease: "sine.inOut" }, 0.6);
      }

      // Blend smoothly into sharp about-orange-bg.png only after the cloud front sweeps over the top
      if (orangeFinish) {
        tl.to(orangeFinish, { opacity: 1, duration: 0.05, ease: "sine.inOut" }, 0.8);
      }

      // Stage 3 (0.85 -> 0.97): Reveal 30 YEARS text & portrait with deeper foreground parallax travel
      tl.to(
        thirtyWrap,
        { opacity: 1, y: 0, duration: 0.1, ease: "power2.out" },
        0.85,
      );
      if (thirtyPortrait) {
        tl.to(
          thirtyPortrait,
          { y: 0, opacity: 1, scale: 1, duration: 0.12, ease: "power2.out" },
          0.85,
        );
      }
      tl.to({}, { duration: 0.03 }, 0.97);

      // Post-pin scroll-out parallax: portrait drifts gently behind the scrolling text plane
      if (thirtyParallax) {
        gsap.fromTo(
          thirtyParallax,
          { y: 0, scale: 1 },
          {
            y: 44,
            scale: 1.03,
            ease: "none",
            scrollTrigger: {
              trigger: outer,
              start: "bottom bottom",
              end: "bottom top",
              scrub: true,
              invalidateOnRefresh: true,
              refreshPriority: 0,
            },
          },
        );
      }

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, stage);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      ro.disconnect();
      gsapCtx.revert();
    };
  }, []);

  return (
    <div ref={outerRef} className="relative">
      <section
        ref={stageRef}
        className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#e5e5e5] bg-cover bg-center bg-no-repeat px-6 py-12 lg:h-[100svh] lg:px-10 lg:py-0"
        style={{
          backgroundImage: "url('/images/background-image/about-bg.png')",
        }}
      >
        {/* Hardware-blurred 2D fractal orange cloud ink canvas */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full scale-[1.06] blur-[10px] motion-reduce:hidden"
          aria-hidden
        />

        {/* Crisp bokeh finish layer matching ThirtyYearsSection seamlessly */}
        <div
          data-orange-finish
          className="pointer-events-none absolute inset-0 bg-[#cc5503] bg-cover bg-center bg-no-repeat opacity-0 motion-reduce:hidden"
          style={{
            backgroundImage: "url('/images/background-image/about-orange-bg.png')",
          }}
          aria-hidden
        />

        {/* Soft top edge blend into Philosophy section above (fades out as orange ink rises) */}
        <div
          data-top-blend
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-[#e5e5e5] to-transparent"
          aria-hidden
        />

        {/* Stage 1: Two-column narrative and image */}
        <div
          data-groundup-grid
          className="relative z-20 mx-auto grid w-full max-w-6xl items-center gap-6 will-change-transform sm:gap-10 lg:grid-cols-2 lg:gap-20 xl:gap-24 motion-reduce:hidden"
        >
          <div className="max-w-xl lg:pt-4">
            <h2 className="text-[1.75rem] font-semibold leading-[1.15] tracking-tight text-[#111] sm:text-4xl lg:text-[2.65rem]">
              A career built from
              <br />
              the ground up.
            </h2>
            <div className="mt-4 space-y-3 text-[16px] leading-[1.55] text-[#6f6f6f] sm:mt-6 sm:space-y-5 sm:text-[19px] lg:mt-8 lg:space-y-6 lg:text-[23px] lg:leading-[1.65]">
              <p>
                Souvagya Mohapatra began his career with The Oberoi Group before
                joining{" "}
                <strong className="font-semibold text-[#4a4a4a]">
                  MAYFAIR Hotels &amp; Resorts
                </strong>{" "}
                in 1994.
              </p>
              <p>
                What followed was a remarkable 30+ year chapter from managing
                day-to-day hotel operations to becoming Executive Director of one of
                eastern India&apos;s prominent hospitality groups.
              </p>
            </div>
          </div>

          <figure className="mx-auto flex w-full max-w-[260px] flex-col items-end sm:max-w-[380px] lg:mx-0 lg:max-w-[520px] lg:justify-self-end">
            <Image
              src="/images/about-ozen-card.png"
              alt="Team at OZEN Reserve Bolifushi"
              width={754}
              height={493}
              className="h-auto w-full"
              sizes="(max-width: 1024px) 90vw, 520px"
            />
            <figcaption
              className="mt-2 mr-3 -rotate-[8deg] font-[family-name:var(--font-fasthand)] text-[1.5rem] leading-none sm:mr-8 sm:text-[2.15rem]"
              style={{ color: accent }}
            >
              the beginning...
            </figcaption>
          </figure>
        </div>

        {/* Stage 2: Centered letter-jump statement inside the same section */}
        <div
          data-groundup-beat
          className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6 opacity-0 motion-reduce:hidden"
        >
          <p className="max-w-[30ch] text-center font-[family-name:var(--font-poppins)] text-[clamp(1.25rem,2.35vw,2.5rem)] leading-[1.24] font-medium tracking-tight text-[#1a1a1a] md:max-w-[34ch]">
            <SplitJumpText segments={GROUND_UP_STATEMENT} />
          </p>
        </div>

        {/* Stage 3: Next section ("30 YEARS") revealed only once the orange ink covers the screen */}
        <div
          data-thirty-stage
          className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6 py-6 text-center text-white opacity-0 will-change-transform motion-reduce:hidden"
        >
          <div className="mx-auto flex max-w-[760px] flex-col items-center">
            <p className="whitespace-nowrap font-[family-name:var(--font-inter)] text-[clamp(3.25rem,8.5vw,118px)] font-semibold leading-none tracking-tight text-white">
              <span className="relative inline-block">
                30
                <sup className="pointer-events-none absolute top-[0.22em] left-full ml-[0.03em] text-[0.4em] font-semibold leading-none">
                  +
                </sup>
              </span>
              <span className="ml-[0.38em]">Years</span>
            </p>

            <p className="mt-3 font-[family-name:var(--font-fasthand)] text-[clamp(1.75rem,5.2vw,3.15rem)] leading-none text-white/95">
              one defining chapter.
            </p>

            <div
              data-thirty-portrait
              className="mt-10 will-change-transform sm:mt-12"
            >
              <div data-thirty-parallax className="will-change-transform">
                <Image
                  src="/images/about-30-portrait.png"
                  alt="Souvagya Mohapatra"
                  width={529}
                  height={794}
                  className="mx-auto h-[min(52svh,580px)] w-auto max-w-[88vw] object-contain sm:h-[min(56svh,600px)]"
                  sizes="(max-width: 768px) 88vw, 529px"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Reduced-motion fallback: static combined view */}
        <div className="relative z-10 hidden w-full max-w-6xl items-center gap-14 py-12 lg:grid-cols-2 lg:gap-20 xl:gap-24 motion-reduce:grid">
          <div className="max-w-xl">
            <h2 className="text-[2rem] font-semibold leading-[1.15] tracking-tight text-[#111] sm:text-4xl lg:text-[2.65rem]">
              A career built from
              <br />
              the ground up.
            </h2>
            <div className="text-copy mt-8 space-y-6 text-[#6f6f6f]">
              <p>
                Souvagya Mohapatra began his career with The Oberoi Group before
                joining{" "}
                <strong className="font-semibold text-[#4a4a4a]">
                  MAYFAIR Hotels &amp; Resorts
                </strong>{" "}
                in 1994.
              </p>
              <p>
                What followed was a remarkable 30+ year chapter from managing
                day-to-day hotel operations to becoming Executive Director of one of
                eastern India&apos;s prominent hospitality groups.
              </p>
              <p>
                Along the way, he gained experience across operations, marketing,
                business development and leadership, building an understanding of
                hospitality from the ground up.
              </p>
            </div>
          </div>
          <figure className="mx-auto flex w-full max-w-[520px] flex-col items-end lg:mx-0 lg:justify-self-end">
            <Image
              src="/images/about-ozen-card.png"
              alt="Team at OZEN Reserve Bolifushi"
              width={754}
              height={493}
              className="h-auto w-full"
              sizes="(max-width: 1024px) 90vw, 520px"
            />
            <figcaption
              className="mt-2 mr-4 -rotate-[8deg] font-[family-name:var(--font-fasthand)] text-[1.85rem] leading-none sm:mr-8 sm:text-[2.15rem]"
              style={{ color: accent }}
            >
              the beginning...
            </figcaption>
          </figure>
        </div>
      </section>
    </div>
  );
}
