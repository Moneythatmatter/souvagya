"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  type AboutRegion,
  COUNTRIES_STATEMENT,
  CountriesBackdropGlow,
  CountriesGrid,
} from "@/components/about/AboutCountriesSection";
import {
  createInkBuffer,
  renderOrangeInkClouds,
} from "@/components/about/orangeInkCanvas";
import { SplitJumpText } from "@/components/home/StoryScrollTrail";

gsap.registerPlugin(ScrollTrigger);

const accent = "#cc5500";
const INK_END_PROGRESS = 0.11;
const COUNTRIES_ENTER_PROGRESS = 0.41;
const COUNTRIES_EXIT_PROGRESS = 0.6;
const DOCTORATE_ENTER_PROGRESS = 0.6;
const DOCTORATE_EXIT_PROGRESS = 0.8;
const NEXT_CHAPTER_ENTER_PROGRESS = 0.8;
const FLOAT_PHASES = [0, 0.27, 0.54, 0.81];
const FLOAT_DURATIONS = [2.4, 2.8, 2.6, 3.0];

export function JourneyDoctorateContent() {
  return (
    <div className="relative mx-auto w-full max-w-[1240px]">
      <div className="relative z-10 grid w-full items-center gap-6 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
        <div className="text-left">
          {/* 2025 badge + vertical rule + script tagline */}
          <div data-stage-rise className="flex items-center gap-4 sm:gap-5">
            <span
              className="flex size-[64px] shrink-0 items-center justify-center rounded-full text-[16px] font-semibold text-white shadow-[0_8px_22px_rgba(204,85,0,0.22)] sm:size-[74px] sm:text-[18px]"
              style={{ backgroundColor: accent }}
            >
              2025
            </span>
            <span
              className="h-10 w-[1.5px] shrink-0 rounded-full opacity-70 sm:h-12"
              style={{ backgroundColor: accent }}
              aria-hidden
            />
            <div className="flex flex-col items-start">
              <p className="font-[family-name:var(--font-fasthand)] text-[30px] leading-none text-[#333] sm:text-[40px]">
                A moment to remember
              </p>
              <svg
                viewBox="0 0 180 12"
                fill="none"
                className="pointer-events-none mt-1 h-2.5 w-[145px] sm:w-[180px]"
                aria-hidden
              >
                <path
                  d="M2 10C54 2 126 2 178 8"
                  stroke={accent}
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeOpacity="0.88"
                />
              </svg>
            </div>
          </div>

          <p
            data-stage-rise
            className="mt-5 text-[14.5px] font-medium text-[#2a2622] sm:mt-6 sm:text-[16px]"
          >
            2025 / ICFAI University, Gangtok
          </p>

          <h2
            data-gsap-reveal
            className="mt-2 font-['Georgia','Times_New_Roman',Times,serif] text-[clamp(2rem,4.3vw,3.75rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[#221f1c] sm:mt-3"
          >
            <span className="block">
              <SplitJumpText segments={[{ text: "A recognition of the" }]} />
            </span>
            <span className="block">
              <SplitJumpText
                segments={[
                  { text: "journey. " },
                  { text: "Not the end of it.", accent: true },
                ]}
              />
            </span>
          </h2>

          <p
            data-stage-rise
            className="mt-3 text-[15px] font-semibold sm:mt-4 sm:text-[17px]"
            style={{ color: accent }}
          >
            Doctorate in Philosophy in Hospitality and Tourism
          </p>

          <div
            data-stage-rise
            className="mt-3 flex max-w-[34rem] items-stretch gap-3.5 sm:mt-4 sm:gap-4"
          >
            <span
              className="w-[2px] shrink-0 rounded-full opacity-80"
              style={{ backgroundColor: accent }}
              aria-hidden
            />
            <p className="font-[family-name:var(--font-open-sans)] text-[14.5px] leading-[1.6] text-[#4a433d] sm:text-[16.5px]">
              Conferred a Doctorate in Philosophy in Hospitality and Tourism for
              his contributions to the industry.
            </p>
          </div>
        </div>

        <figure
          data-stage-rise
          className="relative mx-auto w-full max-w-[440px] lg:mx-0 lg:max-w-[540px] lg:justify-self-end"
        >
          <div className="bg-white p-2.5 shadow-[0_18px_45px_rgba(80,55,35,0.12)] sm:p-3.5">
            <Image
              src="/images/journey-doctorate.webp"
              alt="Doctorate ceremony at ICFAI University, Gangtok"
              width={660}
              height={445}
              className="h-auto max-h-[34svh] w-full object-cover sm:max-h-[42svh] lg:max-h-[54svh]"
              sizes="(max-width: 1023px) 92vw, 540px"
            />
          </div>
        </figure>
      </div>

      {/* Building sketch below the content */}
      <div className="mt-12 flex justify-center sm:mt-14 lg:mt-14 xl:mt-16">
        <Image
          data-stage-rise
          src="/images/background-image/journey/05-Recognition-Facade-and-Laurels.webp"
          alt=""
          width={2172}
          height={724}
          className="pointer-events-none h-auto w-[108%] max-w-[500px] object-contain opacity-85 mix-blend-multiply select-none sm:w-[84%] sm:max-w-[660px] lg:w-[74%] lg:max-w-[840px]"
          sizes="(max-width: 640px) 108vw, (max-width: 1024px) 84vw, 840px"
          aria-hidden
        />
      </div>
    </div>
  );
}

export function JourneyNextChapterContent() {
  return (
    <div className="relative mx-auto grid w-full max-w-[1360px] items-center gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-6">
      <div className="relative z-10 text-left lg:pl-10 xl:pl-14">
        <h2
          data-gsap-reveal
          className="font-['Georgia','Times_New_Roman',Times,serif] text-[clamp(2.35rem,4.6vw,4.35rem)] leading-[1.06] font-normal tracking-[-0.025em] text-[#1e1d1b]"
        >
          <span className="block">
            <SplitJumpText segments={[{ text: "The next chapter" }]} />
          </span>
          <span className="block">
            <SplitJumpText
              segments={[
                { text: "is " },
                { text: "taking shape.", accent: true },
              ]}
            />
          </span>
        </h2>
        <p
          data-stage-rise
          className="mt-5 max-w-[30rem] font-[family-name:var(--font-open-sans)] text-[15.5px] sm:text-[16.5px] leading-[1.62] text-[#3d3a36] sm:mt-6"
        >
          With four South Asian markets under his regional leadership, the
          focus remains on new destinations, partnerships, and the continued
          evolution of luxury hospitality.
        </p>
        <p
          data-stage-rise
          className="mt-5 font-[family-name:var(--font-fasthand)] text-[34px] sm:mt-7 sm:text-[38px]"
          style={{ color: accent }}
        >
          still unfolding...
        </p>
      </div>
      <div
        data-stage-rise
        className="relative z-0 flex justify-center lg:justify-end"
      >
        <Image
          src="/images/background-image/journey/OZEN-Mansion-Kolkata-Engraving-HD (1).png"
          alt="OZEN City Hotel illustration"
          width={1774}
          height={887}
          className="h-auto w-[108%] max-w-[640px] object-contain mix-blend-multiply select-none sm:w-full lg:w-[114%] lg:max-w-none lg:translate-x-6 xl:w-[118%] xl:translate-x-10"
          sizes="(max-width: 1024px) 100vw, 62vw"
        />
      </div>
    </div>
  );
}

type BeatOptions = {
  stage: HTMLElement | null;
  riseSelector: string;
  riseY: number;
  riseScale?: number;
  riseStagger?: number;
  riseDuration?: number;
};

/** Shared in-place letter-jump + companion rise controller across stacked stages. */
function createStageBeat({
  stage,
  riseSelector,
  riseY,
  riseScale = 1,
  riseStagger = 0.08,
  riseDuration = 0.6,
}: BeatOptions) {
  if (!stage) return null;

  const chars = Array.from(stage.querySelectorAll<HTMLElement>("[data-char]"));
  const rises = Array.from(stage.querySelectorAll<HTMLElement>(riseSelector));
  let shown = false;

  const resetValues = () => {
    gsap.set(stage, { y: 0 });
    gsap.set(chars, { y: 36, opacity: 0 });
    if (rises.length > 0) {
      gsap.set(rises, { y: riseY, opacity: 0, scale: riseScale });
    }
  };

  gsap.set(stage, { opacity: 0, y: 0 });
  resetValues();

  const show = () => {
    if (shown) return;
    shown = true;
    const targets = [stage, ...rises, ...chars];
    gsap.killTweensOf(targets);
    gsap.set(stage, { opacity: 1, y: 0 });

    if (chars.length > 0) {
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
    }

    if (rises.length > 0) {
      gsap.fromTo(
        rises,
        { y: riseY, opacity: 0, scale: riseScale },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: riseDuration,
          stagger: rises.length > 1 ? riseStagger : 0,
          ease: "power2.out",
          overwrite: true,
        },
      );
    }
  };

  const hide = (upward: boolean) => {
    if (!shown) return;
    shown = false;
    const targets = [stage, ...rises, ...chars];
    gsap.killTweensOf(targets);
    gsap.to(stage, {
      opacity: 0,
      y: upward ? -24 : 0,
      duration: 0.22,
      ease: "power2.out",
      onComplete: () => {
        if (!shown) resetValues();
      },
    });
  };

  return { show, hide };
}

export function JourneyMayfairInkSection({ regions }: { regions: AboutRegion[] }) {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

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
      const inkProgress = Math.min(1, Math.max(0, progress / INK_END_PROGRESS));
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
      const orangeFinish = stage.querySelector<HTMLElement>("[data-orange-finish]");
      const mayfairStage = stage.querySelector<HTMLElement>("[data-mayfair-stage]");
      const copyEls = Array.from(
        stage.querySelectorAll<HTMLElement>("[data-mayfair-copy-item]"),
      );
      const imageEl = stage.querySelector<HTMLElement>("[data-mayfair-image]");

      const countriesBg = stage.querySelector<HTMLElement>("[data-countries-bg]");
      const countriesGlow = stage.querySelector<HTMLElement>(
        "[data-countries-glow]",
      );

      const countriesStage = stage.querySelector<HTMLElement>(
        "[data-countries-stage]",
      );
      const doctorateStage = stage.querySelector<HTMLElement>(
        "[data-doctorate-stage]",
      );
      const nextChapterStage = stage.querySelector<HTMLElement>(
        "[data-next-chapter-stage]",
      );

      const countryFloats = countriesStage
        ? Array.from(
          countriesStage.querySelectorAll<HTMLElement>("[data-country-float]"),
        )
        : [];

      if (orangeFinish) gsap.set(orangeFinish, { opacity: 0 });
      if (mayfairStage) gsap.set(mayfairStage, { opacity: 1, y: 0 });
      if (copyEls.length > 0) gsap.set(copyEls, { y: 36, opacity: 0 });
      if (imageEl) gsap.set(imageEl, { y: 44, opacity: 0, scale: 0.95 });
      if (countriesBg) {
        gsap.set(countriesBg, { opacity: 0, backgroundColor: "#f4f4f4" });
      }
      if (countriesGlow) gsap.set(countriesGlow, { opacity: 1 });

      // Continuous weightless float loop for country illustrations (matches About page)
      countryFloats.forEach((target, index) => {
        const tilt = index % 2 === 0 ? 0.8 : -0.8;
        const duration = FLOAT_DURATIONS[index % FLOAT_DURATIONS.length];
        const phase = FLOAT_PHASES[index % FLOAT_PHASES.length];

        gsap
          .fromTo(
            target,
            { y: 6, rotation: -tilt },
            {
              y: -18,
              rotation: tilt,
              duration,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            },
          )
          .progress(phase);
      });

      const countriesBeat = createStageBeat({
        stage: countriesStage,
        riseSelector: "[data-country-card]",
        riseY: 44,
        riseScale: 0.94,
        riseStagger: 0.1,
        riseDuration: 0.65,
      });
      const doctorateBeat = createStageBeat({
        stage: doctorateStage,
        riseSelector: "[data-stage-rise]",
        riseY: 32,
      });
      const nextChapterBeat = createStageBeat({
        stage: nextChapterStage,
        riseSelector: "[data-stage-rise]",
        riseY: 32,
      });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: () => {
          const p = tl.progress();
          progress = p;

          if (countriesBeat) {
            if (p >= COUNTRIES_ENTER_PROGRESS && p < COUNTRIES_EXIT_PROGRESS) {
              countriesBeat.show();
            } else {
              countriesBeat.hide(p >= COUNTRIES_EXIT_PROGRESS);
            }
          }

          if (doctorateBeat) {
            if (p >= DOCTORATE_ENTER_PROGRESS && p < DOCTORATE_EXIT_PROGRESS) {
              doctorateBeat.show();
            } else {
              doctorateBeat.hide(p >= DOCTORATE_EXIT_PROGRESS);
            }
          }

          if (nextChapterBeat) {
            if (p >= NEXT_CHAPTER_ENTER_PROGRESS) {
              nextChapterBeat.show();
            } else {
              nextChapterBeat.hide(false);
            }
          }
        },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 5.6)}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          refreshPriority: 0,
          invalidateOnRefresh: true,
        },
      });

      // Pin the preceding early-chapters section in place while the orange ink sweeps over the full screen
      const earlyChaptersSection = document.getElementById(
        "early-chapters-section",
      );
      if (earlyChaptersSection) {
        ScrollTrigger.create({
          trigger: earlyChaptersSection,
          start: "bottom bottom",
          end: () => `+=${Math.round(window.innerHeight * 0.95)}`,
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
          refreshPriority: 0,
          invalidateOnRefresh: true,
        });
      }

      // Dummy span mapping 0 -> 1 cleanly across the full pinned scroll range
      tl.to({}, { duration: 1 }, 0);

      // Lock in solid #cc5503 finish once the ink clouds cover the full viewport
      if (orangeFinish) {
        tl.to(
          orangeFinish,
          { opacity: 1, duration: 0.04, ease: "sine.inOut" },
          0.08,
        );
      }

      // Reveal MAYFAIR copy & portrait once the orange ink covers the chapter behind it
      if (copyEls.length > 0) {
        tl.to(
          copyEls,
          {
            y: 0,
            opacity: 1,
            duration: 0.045,
            stagger: 0.004,
            ease: "power2.out",
          },
          0.055,
        );
      }
      if (imageEl) {
        tl.to(
          imageEl,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.05,
            ease: "power2.out",
          },
          0.055,
        );
      }

      // Stage 1 -> Stage 2: In-place crossfade from MAYFAIR (#cc5503) to Four Countries (#f4f4f4)
      if (mayfairStage) {
        tl.to(
          mayfairStage,
          { opacity: 0, y: -36, duration: 0.05, ease: "power2.inOut" },
          0.36,
        );
      }
      if (countriesBg) {
        tl.to(
          countriesBg,
          { opacity: 1, duration: 0.06, ease: "sine.inOut" },
          0.37,
        );
        // Stage 2 -> Stage 3: Smooth background shift (#f4f4f4 -> #faf5ee) for Doctorate
        tl.to(
          countriesBg,
          { backgroundColor: "#faf5ee", duration: 0.07, ease: "sine.inOut" },
          0.56,
        );
        // Stage 3 -> Stage 4: Smooth background transition (#faf5ee -> #f7f5f2) for Next Chapter
        tl.to(
          countriesBg,
          { backgroundColor: "#f7f5f2", duration: 0.075, ease: "sine.inOut" },
          0.76,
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
    <section
      ref={stageRef}
      className="relative z-30 -mt-[100svh] flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-transparent px-6 py-8 text-white lg:h-[100svh] lg:px-10 lg:py-0 motion-reduce:mt-0 motion-reduce:h-auto motion-reduce:bg-[#cc5503] motion-reduce:bg-[url('/images/background-image/about-orange-bg-mobile.webp')] motion-reduce:sm:bg-[url('/images/background-image/about-orange-bg.webp')] motion-reduce:bg-cover motion-reduce:bg-center motion-reduce:bg-no-repeat motion-reduce:py-16 lg:motion-reduce:py-24"
    >
      {/* Hardware-blurred 2D fractal orange cloud ink canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.06] blur-[10px] motion-reduce:hidden"
        aria-hidden
      />

      {/* Orange bokeh finish layer locked in once ink sweep fills viewport */}
      <div
        data-orange-finish
        className="pointer-events-none absolute inset-0 bg-[#cc5503] bg-[url('/images/background-image/about-orange-bg-mobile.webp')] bg-cover bg-center bg-no-repeat opacity-0 sm:bg-[url('/images/background-image/about-orange-bg.webp')] motion-reduce:hidden"
        aria-hidden
      />

      {/* Stage 1: MAYFAIR copy + photo */}
      <div
        data-mayfair-stage
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-8 self-start pt-8 will-change-transform sm:gap-14 sm:pt-14 lg:max-w-[1220px] lg:grid-cols-[minmax(0,1.18fr)_minmax(0,0.82fr)] lg:gap-12 lg:self-center lg:pt-0 motion-reduce:opacity-100"
      >
        <div>
          <p
            data-mayfair-copy-item
            className="text-[14px] font-semibold tracking-[0.08em] uppercase text-white/85 opacity-0 sm:text-[16px] motion-reduce:opacity-100 motion-reduce:translate-y-0"
          >
            2012 / MAYFAIR HOTELS &amp; RESORTS
          </p>
          <h2
            data-gsap-reveal
            data-mayfair-copy-item
            className="mt-3 text-[clamp(2rem,4.9vw,80px)] leading-[1.06] font-normal tracking-tight opacity-0 sm:mt-5 lg:text-[clamp(2rem,4vw,62px)] motion-reduce:opacity-100 motion-reduce:translate-y-0"
          >
            <span className="lg:block">Twenty-six years.</span>{" "}
            <span className="lg:block">From operations to</span>{" "}
            <span className="lg:block lg:whitespace-nowrap">
              executive leadership.
            </span>
          </h2>
          <p
            data-mayfair-copy-item
            className="mt-4 max-w-[34rem] text-[15px] leading-[1.65] text-white/90 opacity-0 sm:mt-6 sm:text-[16px] motion-reduce:opacity-100 motion-reduce:translate-y-0"
          >
            As Executive Director, he entered the final chapter of his long
            association with MAYFAIR—a period during which he had witnessed
            the group&apos;s expansion from one property to twelve.
          </p>
          <p
            data-mayfair-copy-item
            className="mt-5 font-[family-name:var(--font-fasthand)] text-[30px] text-white/95 opacity-0 sm:mt-8 sm:text-[40px] motion-reduce:opacity-100 motion-reduce:translate-y-0"
          >
            one defining chapter
          </p>
        </div>

        <div
          data-mayfair-image
          className="flex justify-center opacity-0 lg:justify-end motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:scale-100"
        >
          <Image
            src="/images/journey-mayfair-2012.webp"
            alt="Souvagya Mohapatra with Mayfair colleagues"
            width={535}
            height={714}
            className="block h-auto w-[78vw] max-w-[360px] object-contain sm:w-[68vw] sm:max-w-[420px] lg:max-h-[78svh] lg:w-[min(100%,535px)] lg:max-w-none"
            sizes="(max-width: 639px) 78vw, (max-width: 1023px) 68vw, 535px"
          />
        </div>
      </div>

      {/* Shared backdrop crossfading #cc5503 -> #f4f4f4 -> #faf5ee -> #f7f5f2 */}
      <div
        data-countries-bg
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden bg-[#f4f4f4] opacity-0 motion-reduce:hidden"
        aria-hidden
      >
        <div data-countries-glow className="pointer-events-none absolute inset-0">
          <CountriesBackdropGlow />
        </div>
      </div>

      {/* Stage 2: In-place Four Countries statement + floating illustrations */}
      <div
        data-countries-stage
        className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-start px-6 pt-14 pb-10 opacity-0 motion-reduce:hidden sm:pt-16 lg:justify-center lg:px-10 lg:py-10"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center">
          <p className="mx-auto max-w-[50rem] text-center font-['Times_New_Roman',Times,serif] text-[clamp(1.35rem,2.4vw,1.95rem)] font-medium leading-[1.45] text-[#3a3a3a]">
            <SplitJumpText segments={COUNTRIES_STATEMENT} />
          </p>
          <CountriesGrid regions={regions} />
        </div>
      </div>

      {/* Stage 3: In-place Doctorate Recognition */}
      <div
        data-doctorate-stage
        className="pointer-events-none absolute inset-0 z-30 flex items-start justify-center overflow-hidden px-6 pt-12 pb-8 opacity-0 motion-reduce:hidden sm:pt-14 lg:items-center lg:px-10 lg:py-6"
      >
        <JourneyDoctorateContent />
      </div>

      {/* Stage 4: In-place Next Chapter (#f7f5f2) */}
      <div
        data-next-chapter-stage
        className="pointer-events-none absolute inset-0 z-30 flex items-start justify-center overflow-hidden px-6 pt-14 pb-8 opacity-0 motion-reduce:hidden sm:pt-16 lg:items-center lg:px-10 lg:py-8"
      >
        <JourneyNextChapterContent />
      </div>
    </section>
  );
}
