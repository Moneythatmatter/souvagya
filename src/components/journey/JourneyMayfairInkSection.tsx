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
const INK_END_PROGRESS = 0.17;
const COUNTRIES_ENTER_PROGRESS = 0.41;
const COUNTRIES_EXIT_PROGRESS = 0.6;
const DOCTORATE_ENTER_PROGRESS = 0.6;
const DOCTORATE_EXIT_PROGRESS = 0.8;
const NEXT_CHAPTER_ENTER_PROGRESS = 0.8;
const FLOAT_PHASES = [0, 0.27, 0.54, 0.81];
const FLOAT_DURATIONS = [2.4, 2.8, 2.6, 3.0];

export function JourneyDoctorateContent() {
  return (
    <div className="relative mx-auto grid w-full max-w-[1440px] items-center gap-6 lg:grid-cols-[auto_minmax(0,1fr)] lg:items-start lg:gap-10 lg:pl-12 xl:gap-12 xl:pl-20">
      <figure
        data-stage-rise
        className="relative mx-auto w-full max-w-[340px] sm:max-w-[460px] lg:mx-0 lg:mt-3 lg:w-fit lg:max-w-[500px]"
      >
        <div className="relative bg-white p-2.5 shadow-[0_16px_40px_rgba(0,0,0,0.08)] sm:p-3.5">
          <Image
            src="/images/journey-doctorate.webp"
            alt="Doctorate ceremony at ICFAI University, Gangtok"
            width={660}
            height={445}
            className="h-auto max-h-[28svh] w-full object-cover sm:max-h-[35svh] lg:max-h-[48svh] lg:w-[min(34vw,500px)]"
            sizes="(max-width: 1023px) 90vw, 500px"
          />
          <span
            className="absolute -bottom-3 -left-2 flex size-[64px] items-center justify-center rounded-full text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.16)] sm:-bottom-4 sm:-left-3 sm:size-[84px] sm:text-[18px] lg:-bottom-5 lg:size-[98px] lg:text-[20px]"
            style={{
              background:
                "radial-gradient(circle at 35% 30%, #f8e7b0 0%, #e4bc58 42%, #c9962e 100%)",
            }}
          >
            2025
          </span>
        </div>
        <figcaption
          className="mt-4 ml-5 inline-block -rotate-6 font-[family-name:var(--font-fasthand)] text-[1.65rem] leading-none sm:mt-5 sm:ml-8 sm:text-[2.1rem] lg:pointer-events-none lg:absolute lg:top-full lg:left-6 lg:mt-5 lg:ml-0 lg:text-[40px]"
          style={{ color: accent }}
        >
          a moment to remember
        </figcaption>
      </figure>

      <div className="text-left">
        <p
          data-stage-rise
          className="text-[14px] font-medium text-[#2a2a2a] sm:text-[16px]"
        >
          2025 / ICFAI University, Gangtok
        </p>
        <h2
          data-gsap-reveal
          className="mt-2 font-[family-name:var(--font-poppins)] text-[clamp(1.35rem,3.45vw,56px)] leading-[1.04] font-normal tracking-tight text-[#111] sm:mt-4"
        >
          <span className="block sm:whitespace-nowrap">
            <SplitJumpText segments={[{ text: "A recognition of the" }]} />
          </span>
          <span className="block sm:whitespace-nowrap">
            <SplitJumpText segments={[{ text: "journey. Not the end of it." }]} />
          </span>
        </h2>
        <p
          data-stage-rise
          className="mt-3 text-[15px] font-semibold sm:mt-5 sm:text-[18px]"
          style={{ color: accent }}
        >
          Doctorate in Philosophy in Hospitality and Tourism
        </p>
        <p
          data-stage-rise
          className="mt-2 max-w-9xl text-[14px] leading-[1.55] text-[#6a6a6a] sm:mt-4 sm:text-[18px]"
        >
          Conferred a Doctorate in Philosophy in Hospitality and Tourism for his
          contributions to the industry.
        </p>
        <div
          data-stage-rise
          className="mt-5 flex justify-center sm:mt-6 lg:mt-8 lg:justify-start"
        >
          <Image
            src="/images/background-image/journey/05-Recognition-Facade-and-Laurels.webp"
            alt=""
            width={2172}
            height={724}
            className="pointer-events-none h-auto max-h-[18svh] w-full max-w-[360px] object-contain mix-blend-multiply select-none sm:max-h-[21svh] sm:max-w-[500px] lg:max-h-[24svh] lg:max-w-[660px]"
            sizes="(max-width: 640px) 360px, (max-width: 1024px) 500px, 660px"
            aria-hidden
          />
        </div>
      </div>
    </div>
  );
}

export function JourneyNextChapterContent() {
  return (
    <div className="relative mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
      <div>
        <h2
          data-gsap-reveal
          className="font-[family-name:var(--font-poppins)] text-[clamp(1.85rem,4.45vw,64px)] leading-[1.02] font-normal tracking-tight text-white"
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
          className="mt-4 max-w-xl text-[15px] leading-[1.65] text-white/90 sm:mt-6 sm:text-[16px]"
        >
          With four South Asian markets under his regional leadership, the
          focus remains on new destinations, partnerships, and the continued
          evolution of luxury hospitality.
        </p>
        <p
          data-stage-rise
          className="mt-4 font-[family-name:var(--font-fasthand)] text-[28px] sm:mt-6 sm:text-[32px]"
          style={{ color: accent }}
        >
          still unfolding...
        </p>
      </div>
      <div data-stage-rise className="flex justify-center lg:justify-end">
        <Image
          src="/images/journey-next-chapter.webp"
          alt="Souvagya Mohapatra with the team at OZEN Reserve Bolifushi"
          width={518}
          height={343}
          className="h-auto max-h-[32svh] w-auto max-w-[520px] object-contain sm:max-h-[40svh] lg:max-h-none lg:w-full"
          sizes="(max-width: 1024px) 90vw, 520px"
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
      const inkProgress = progress / INK_END_PROGRESS;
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
      const nextGlow = stage.querySelector<HTMLElement>("[data-next-glow]");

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
      if (nextGlow) gsap.set(nextGlow, { opacity: 0 });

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

      // Dummy span mapping 0 -> 1 cleanly across the full pinned scroll range
      tl.to({}, { duration: 1 }, 0);

      // Lock in solid #cc5503 finish as cloud ink sweeps bottom-to-top
      if (orangeFinish) {
        tl.to(
          orangeFinish,
          { opacity: 1, duration: 0.05, ease: "sine.inOut" },
          0.09,
        );
      }

      // Reveal MAYFAIR copy & portrait immediately as the orange ink rises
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
          0.025,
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
          0.025,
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
        // Stage 2 -> Stage 3: Smooth background shift (#f4f4f4 -> #e4e4e4) for Doctorate
        tl.to(
          countriesBg,
          { backgroundColor: "#e4e4e4", duration: 0.07, ease: "sine.inOut" },
          0.56,
        );
        // Stage 3 -> Stage 4: Smooth background transition (#e4e4e4 -> #1c1c1c) for Next Chapter
        tl.to(
          countriesBg,
          { backgroundColor: "#1c1c1c", duration: 0.075, ease: "sine.inOut" },
          0.76,
        );
      }
      if (countriesGlow) {
        tl.to(
          countriesGlow,
          { opacity: 0, duration: 0.06, ease: "sine.inOut" },
          0.76,
        );
      }
      if (nextGlow) {
        tl.to(
          nextGlow,
          { opacity: 1, duration: 0.075, ease: "sine.inOut" },
          0.77,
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
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-white px-6 py-8 text-white lg:h-[100svh] lg:px-10 lg:py-0 motion-reduce:h-auto motion-reduce:bg-[#cc5503] motion-reduce:py-16 lg:motion-reduce:py-24"
    >
      {/* Hardware-blurred 2D fractal orange cloud ink canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.06] blur-[10px] motion-reduce:hidden"
        aria-hidden
      />

      {/* Solid #cc5503 finish layer locked in once ink sweep fills viewport */}
      <div
        data-orange-finish
        className="pointer-events-none absolute inset-0 bg-[#cc5503] opacity-0 motion-reduce:hidden"
        aria-hidden
      />

      {/* Stage 1: MAYFAIR copy + photo */}
      <div
        data-mayfair-stage
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 self-start pt-10 will-change-transform sm:gap-14 sm:pt-14 lg:grid-cols-2 lg:gap-16 lg:self-center lg:pt-0 motion-reduce:opacity-100"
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
            className="mt-3 text-[clamp(2rem,4.9vw,84px)] leading-[1.05] font-normal tracking-tight opacity-0 sm:mt-5 motion-reduce:opacity-100 motion-reduce:translate-y-0"
          >
            Twenty-six years. From operations to executive leadership.
          </h2>
          <p
            data-mayfair-copy-item
            className="mt-4 text-[15px] leading-[1.65] text-white/90 opacity-0 sm:mt-6 sm:text-[16px] motion-reduce:opacity-100 motion-reduce:translate-y-0"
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
            className="h-auto max-h-[34svh] w-auto max-w-full object-contain sm:max-h-[42svh] lg:max-h-[78svh] lg:w-[min(100%,535px)]"
            sizes="(max-width: 1023px) 85vw, 535px"
          />
        </div>
      </div>

      {/* Shared backdrop crossfading #cc5503 -> #f4f4f4 -> #e4e4e4 -> #1c1c1c */}
      <div
        data-countries-bg
        className="pointer-events-none absolute inset-0 z-20 overflow-hidden bg-[#f4f4f4] opacity-0 motion-reduce:hidden"
        aria-hidden
      >
        <div data-countries-glow className="pointer-events-none absolute inset-0">
          <CountriesBackdropGlow />
        </div>
        <div
          data-next-glow
          className="pointer-events-none absolute inset-0 opacity-0"
        >
          <div className="absolute -top-40 -right-32 size-[34rem] rounded-full bg-[#111]" />
          <div className="absolute -bottom-48 -left-24 size-[32rem] rounded-full bg-black/50" />
          <div className="absolute top-1/3 right-[18%] size-72 rounded-full bg-white/[0.03]" />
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
        className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-6 py-8 opacity-0 motion-reduce:hidden lg:px-10"
      >
        <JourneyDoctorateContent />
      </div>

      {/* Stage 4: In-place Next Chapter (#1c1c1c) */}
      <div
        data-next-chapter-stage
        className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-6 py-8 opacity-0 motion-reduce:hidden lg:px-10"
      >
        <JourneyNextChapterContent />
      </div>
    </section>
  );
}
