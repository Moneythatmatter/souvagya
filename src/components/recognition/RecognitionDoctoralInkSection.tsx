"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { applySweepArcFrame } from "@/components/about/AboutPhilosophySection";
import {
  createInkBuffer,
  renderOrangeInkClouds,
} from "@/components/about/orangeInkCanvas";
import { LaurelBadge } from "@/components/home/LaurelBadge";
import {
  BASE_RIGHT_TRAIL_ITEMS as RIGHT_TRAIL_ITEMS,
  SplitJumpText,
  type TextSegment,
  type TrailItem,
  TrailNode,
} from "@/components/home/StoryScrollTrail";

gsap.registerPlugin(ScrollTrigger);

const accent = "#cc5500";

const RECOGNITION_LEFT_TRAIL_ITEMS: TrailItem[] = [
  { kind: "img", src: "/images/recognition-trailing-images/trailing-image1.webp", w: 1968, h: 2184, size: 190, laneY: 0.03 },
  { kind: "img", src: "/images/recognition-trailing-images/trailing-image2.webp", w: 1280, h: 853, size: 250, laneY: 0.09 },
  { kind: "img", src: "/images/recognition-trailing-images/trailing-image3.webp", w: 1968, h: 2184, size: 190, laneY: 0.14 },
  { kind: "block", color: "#cc5500", size: 42, laneY: 0.12 },
  { kind: "img", src: "/images/recognition-trailing-images/trailing-image4.webp", w: 1267, h: 1280, size: 210, laneY: 0.06 },
  { kind: "img", src: "/images/recognition-trailing-images/trailing-image5.webp", w: 1600, h: 1167, size: 245, laneY: 0.13 },
  { kind: "img", src: "/images/recognition-trailing-images/trailing-image6.webp", w: 1644, h: 2560, size: 165, laneY: 0.02 },
  { kind: "img", src: "/images/recognition-trailing-images/trailing-image7.webp", w: 1600, h: 1200, size: 250, laneY: 0.11 },
  { kind: "img", src: "/images/recognition-trailing-images/trailing-image8.webp", w: 1200, h: 1600, size: 175, laneY: 0.04 },
  { kind: "img", src: "/images/recognition-trailing-images/trailing-image9.webp", w: 1600, h: 1200, size: 245, laneY: 0.05 },
  { kind: "img", src: "/images/recognition-trailing-images/trailing-image10.webp", w: 1600, h: 1066, size: 250, laneY: 0.11 },
  { kind: "img", src: "/images/recognition-trailing-images/trailing-image11.webp", w: 959, h: 1280, size: 175, laneY: 0.08 },
  { kind: "img", src: "/images/recognition-trailing-images/trailing-image12.webp", w: 6000, h: 4000, size: 250, laneY: 0.04 },
  { kind: "img", src: "/images/recognition-trailing-images/trailing-image13.webp", w: 6048, h: 4024, size: 245, laneY: 0.15 },
];

const HERO_SUB_SEGMENTS: TextSegment[] = [
  {
    text: "A collection of recognitions, professional milestones, and conversations from a career spanning more than three decades.",
  },
];

const JOURNEY_MOMENTS_SEGMENTS: TextSegment[] = [
  { text: "Some moments mark what we've achieved. Others remind us " },
  { text: "why the journey matters.", accent: true },
];

const ACHIEVEMENTS = [
  {
    badge: "HON.",
    title: "Honorary Doctorate",
    body: "ICFAI University, Sikkim. Recognising contributions to hospitality and tourism.",
    images: [
      {
        src: "/images/recognition-cert-doctorate.webp",
        alt: "ICFAI University doctorate certificate",
        width: 211,
        height: 281,
        className: "h-auto w-[280px] shadow-[0_18px_40px_rgba(0,0,0,0.18)]",
      },
    ],
  },
  {
    badge: "HON.",
    title: "Honorary Doctorate Award (Honoris Causa)",
    body: "Conferred by Integrated Global University in recognition of his commitment and contributions to society.",
    images: [
      {
        src: "/images/recognition/honorary-doctorate.webp",
        alt: "ICFAI University doctorate certificate",
        width: 211,
        height: 281,
        className: "h-auto w-[280px] shadow-[0_18px_40px_rgba(0,0,0,0.18)]",
      },
    ],
  },
  {
    badge: "2026",
    title: "Bharat Ratna Atal Bihari Vajpayee Leadership Award 2026 – Memento & Certificate of Appreciation",
    body: "Presented by Deendayal Upadhyaya Foundation in recognition of outstanding achievements, exceptional service and professional dedication.",
    images: [
      {
        src: "/images/recognition/atal-bihari-vajpayee-award.webp",
        alt: "Dr. Souvagya Mohapatra at the Atal Bihari Vajpayee Leadership Award & Honorary Doctorate Ceremony",
        width: 720,
        height: 1280,
        className: "h-[320px] w-auto object-contain shadow-[0_20px_44px_rgba(0,0,0,0.18)]",
      },
      {
        src: "/images/recognition/bharat-ratna.webp",
        alt: "Honorary doctorate certificate",
        width: 1086,
        height: 1448,
        className: "h-[320px] w-auto object-contain shadow-[0_20px_44px_rgba(0,0,0,0.18)]",
      },
    ],
  },
  {
    badge: "2019",
    title: "Excellence in Tourism & Hospitality",
    body: "Honorary Diploma presented at the 39th World Congress of Poets.",
    images: [
      {
        src: "/images/recognition-cert-poets.webp",
        alt: "39th World Congress of Poets honorary diploma",
        width: 215,
        height: 300,
        className: "h-auto w-[250px] shadow-[0_20px_44px_rgba(0,0,0,0.18)]",
      },
    ],
  },
  {
    badge: "HON.",
    title: "Hotelier India Power List",
    body: "Recognized among influential professionals in the hospitality industry.",
    images: [
      {
        src: "/images/recognition-cert-hotelier.webp",
        alt: "Hotelier India certificate of appreciation, 2018",
        width: 270,
        height: 193,
        className: "h-auto w-[420px] shadow-[0_20px_44px_rgba(0,0,0,0.18)]",
      },
    ],
  },
] as const;

const DOCTORATE_POLAROIDS = [
  {
    src: "/images/recognition-gown.webp",
    alt: "Dr. Souvagya Mohapatra in academic regalia",
    width: 573,
    height: 550,
  },
  {
    src: "/images/recognition-podium-award.webp",
    alt: "Dr. Souvagya Mohapatra receiving the Honorary Doctorate Award",
    width: 572,
    height: 550,
  },
  {
    src: "/images/recognition-certificate.webp",
    alt: "Receiving the doctoral certificate",
    width: 572,
    height: 490,
  },
] as const;

const MOMENT_LINE_1: TextSegment[] = [{ text: "A lifetime in hospitality." }];
const MOMENT_LINE_2: TextSegment[] = [{ text: "A doctoral recognition." }];
const CONFERRED_SEGMENTS: TextSegment[] = [
  {
    text: "In November 2025, Dr. Souvagya Mohapatra was conferred an Honorary Doctorate of Philosophy (Ph.D.) in Hospitality and Tourism.",
  },
];

// Unified single-pin timeline (matches AboutGroundUpSection: zero gap into orange ink)
const INTRO_1_EXIT = 0.22;
const INTRO_2_ENTER = 0.22;
const INTRO_2_EXIT = 0.43;
const INK_START_PROGRESS = 0.41;
const INK_SPAN_PROGRESS = 0.09;
const BEAT_1_ENTER = 0.45;
const BEAT_1_EXIT = 0.66;
const BEAT_2_ENTER = 0.67;
const BEAT_2_EXIT = 0.84;
const BEAT_4_ENTER = 0.84;
const FLOAT_PHASES = [0, 0.34, 0.68];
const FLOAT_DURATIONS = [2.5, 2.85, 2.65];

function createStageBeat(
  container: HTMLElement | null,
  riseSelector: string,
  riseScale = 1,
) {
  if (!container) return null;

  const chars = Array.from(container.querySelectorAll<HTMLElement>("[data-char]"));
  const rises = Array.from(
    container.querySelectorAll<HTMLElement>(riseSelector),
  );
  let shown = false;

  const resetValues = () => {
    gsap.set(container, { y: 0 });
    gsap.set(chars, { y: 36, opacity: 0 });
    if (rises.length > 0) {
      gsap.set(rises, { y: 38, opacity: 0, scale: riseScale });
    }
  };

  gsap.set(container, { opacity: 0, y: 0 });
  resetValues();

  const show = () => {
    if (shown) return;
    shown = true;
    const targets = [container, ...rises, ...chars];
    gsap.killTweensOf(targets);
    gsap.set(container, { opacity: 1, y: 0 });

    if (chars.length > 0) {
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
    }

    if (rises.length > 0) {
      gsap.fromTo(
        rises,
        { y: 38, opacity: 0, scale: riseScale },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.65,
          stagger: 0.09,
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
      y: upward ? -26 : 0,
      duration: 0.24,
      ease: "power2.out",
      onComplete: () => {
        if (!shown) resetValues();
      },
    });
  };

  return { show, hide };
}

export function RecognitionDoctoralInkSection() {
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [hoveredAchievement, setHoveredAchievement] = useState<number | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!stage || !canvas) return;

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

    const mm = gsap.matchMedia();

    const setup = (isMobile: boolean) => {
      const whiteFinish = stage.querySelector<HTMLElement>("[data-white-finish]");
      const orangeFinish = stage.querySelector<HTMLElement>("[data-orange-finish]");
      const paperEnd = stage.querySelector<HTMLElement>("[data-paper-end]");
      const intro1El = stage.querySelector<HTMLElement>("[data-rec-intro-1]");
      const intro2El = stage.querySelector<HTMLElement>("[data-rec-intro-2]");
      const beat1El = stage.querySelector<HTMLElement>("[data-rec-beat-1]");
      const beat2El = stage.querySelector<HTMLElement>("[data-rec-beat-2]");
      const beat4El = stage.querySelector<HTMLElement>("[data-rec-beat-4]");
      const leftEls = Array.from(
        stage.querySelectorAll<HTMLElement>("[data-left-arc]"),
      );
      const rightEls = Array.from(
        stage.querySelectorAll<HTMLElement>("[data-right-arc]"),
      );
      const polaroidFloats = beat1El
        ? Array.from(
          beat1El.querySelectorAll<HTMLElement>("[data-polaroid-float]"),
        )
        : [];

      let W = stage.offsetWidth;
      let H = stage.offsetHeight;
      const measure = () => {
        W = stage.offsetWidth;
        H = stage.offsetHeight;
      };

      if (whiteFinish) gsap.set(whiteFinish, { opacity: 0 });
      if (orangeFinish) gsap.set(orangeFinish, { opacity: 0 });
      if (paperEnd) gsap.set(paperEnd, { opacity: 0 });
      gsap.set([...leftEls, ...rightEls], {
        xPercent: -50,
        yPercent: -50,
        scale: 0,
        opacity: 0,
      });

      polaroidFloats.forEach((target, index) => {
        const tilt = index % 2 === 0 ? 0.9 : -0.9;
        const duration = FLOAT_DURATIONS[index % FLOAT_DURATIONS.length];
        const phase = FLOAT_PHASES[index % FLOAT_PHASES.length];

        gsap
          .fromTo(
            target,
            { y: 6, rotation: -tilt },
            {
              y: -16,
              rotation: tilt,
              duration,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            },
          )
          .progress(phase);
      });

      const intro1 = createStageBeat(intro1El, "[data-rec-rise]");
      const intro2 = createStageBeat(intro2El, "[data-rec-rise]");
      const beat1 = createStageBeat(
        beat1El,
        "[data-rec-rise], [data-polaroid-card]",
        0.94,
      );
      const beat2 = createStageBeat(beat2El, "[data-rec-rise]");
      const beat4 = createStageBeat(beat4El, "[data-achieve-rise]");
      if (!intro1 || !intro2 || !beat1 || !beat2 || !beat4) return;

      let intro1Active = false;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: () => {
          const p = tl.progress();
          progress = p;
          const rect = stage.getBoundingClientRect();

          const inIntro1 = p < INTRO_1_EXIT && rect.top <= window.innerHeight * 0.75;
          if (inIntro1) {
            if (!intro1Active) {
              intro1Active = true;
              intro1.show();
            }
          } else if (intro1Active) {
            intro1Active = false;
            intro1.hide(p >= INTRO_1_EXIT);
          }

          if (p >= INTRO_2_ENTER && p < INTRO_2_EXIT) {
            intro2.show();
          } else {
            intro2.hide(p >= INTRO_2_EXIT);
          }

          if (p >= BEAT_1_ENTER && p < BEAT_1_EXIT) {
            beat1.show();
          } else {
            beat1.hide(p >= BEAT_1_EXIT);
          }

          if (p >= BEAT_2_ENTER && p < BEAT_2_EXIT) {
            beat2.show();
          } else {
            beat2.hide(p >= BEAT_2_EXIT);
          }

          if (p >= BEAT_4_ENTER) {
            if (beat4El) beat4El.style.pointerEvents = "auto";
            beat4.show();
          } else {
            if (beat4El) beat4El.style.pointerEvents = "none";
            beat4.hide(false);
          }
        },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * (isMobile ? 7.6 : 7.0))}`,
          pin: true,
          scrub: 0.55,
          anticipatePin: 1,
          refreshPriority: 0,
          invalidateOnRefresh: true,
          onRefresh: measure,
        },
      });

      tl.to({}, { duration: 1 }, 0);

      // Intro Beat 1 trail: left-to-right sweep on tablet/desktop
      if (!isMobile) {
        leftEls.forEach((el, i) => {
          const laneY = RECOGNITION_LEFT_TRAIL_ITEMS[i]?.laneY ?? 0.08;
          const proxy = { p: 0 };
          tl.to(
            proxy,
            {
              p: 1,
              duration: 0.08,
              onUpdate: () => {
                applySweepArcFrame(el, proxy.p, laneY, 1, W, H);
              },
            },
            0.01 + i * 0.013,
          );
        });
      }

      // Crossfade seamlessly to white for "a journey of moments"
      if (whiteFinish) {
        tl.to(
          whiteFinish,
          { opacity: 1, duration: 0.05, ease: "sine.inOut" },
          0.19,
        );
      }

      // Intro Beat 2 trail: right-to-left sweep across lower half right up to the orange ink
      rightEls.forEach((el, i) => {
        const laneY = RIGHT_TRAIL_ITEMS[i]?.laneY ?? 0.08;
        const proxy = { p: 0 };
        tl.to(
          proxy,
          {
            p: 1,
            duration: 0.075,
            onUpdate: () => {
              applySweepArcFrame(el, proxy.p, laneY, -1, W, H);
            },
          },
          0.23 + i * 0.012,
        );
      });

      // Lock in about-orange-bg.webp bokeh finish as orange ink clouds surge over white
      if (orangeFinish) {
        tl.to(
          orangeFinish,
          { opacity: 1, duration: 0.045, ease: "sine.inOut" },
          0.465,
        );
      }

      // Crossfade smoothly into #ebebeb right as Achievements (Beat 4) enters
      if (paperEnd) {
        tl.to(
          paperEnd,
          { opacity: 1, duration: 0.065, ease: "sine.inOut" },
          0.785,
        );
      }

      ScrollTrigger.create({
        trigger: stage,
        start: "top 75%",
        end: "bottom top",
        invalidateOnRefresh: true,
        refreshPriority: 0,
        onEnter: () => {
          if (tl.progress() < INTRO_1_EXIT && !intro1Active) {
            intro1Active = true;
            intro1.show();
          }
        },
        onEnterBack: () => {
          if (tl.progress() < INTRO_1_EXIT && !intro1Active) {
            intro1Active = true;
            intro1.show();
          }
        },
        onLeaveBack: () => {
          if (intro1Active) {
            intro1Active = false;
            intro1.hide(false);
          }
        },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    mm.add("(max-width: 639px)", () => setup(true));
    mm.add("(min-width: 640px)", () => setup(false));

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      ro.disconnect();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={stageRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#e5e5e5] bg-cover bg-center bg-no-repeat px-6 py-0 text-center text-white lg:h-[100svh] lg:px-10 motion-reduce:block motion-reduce:h-auto motion-reduce:py-20"
      style={{
        backgroundImage: "url('/images/background-image/about-bg.webp')",
      }}
    >
      {/* Coastal panorama behind Intro Beat 1 */}
      <Image
        src="/images/background-image/recognition/03-Coastal-Hospitality-Panorama.webp"
        alt=""
        width={2167}
        height={726}
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[2] h-auto w-full object-cover object-bottom mix-blend-multiply select-none [mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)] motion-reduce:hidden"
        sizes="100vw"
        aria-hidden
      />

      {/* White wash for Intro Beat 2 */}
      <div
        data-white-finish
        className="pointer-events-none absolute inset-0 z-[5] bg-white opacity-0 motion-reduce:hidden"
        aria-hidden
      />

      {/* Trailing frames for Intro Beats 1 & 2 */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden motion-reduce:hidden">
        {RECOGNITION_LEFT_TRAIL_ITEMS.map((item, i) => (
          <TrailNode key={`rec-left-${i}`} item={item} attr="data-left-arc" />
        ))}
        {RIGHT_TRAIL_ITEMS.map((item, i) => (
          <TrailNode key={`rec-right-${i}`} item={item} attr="data-right-arc" />
        ))}
      </div>

      {/* Reduced-motion orange bokeh backdrop */}
      <div
        className="pointer-events-none absolute inset-0 z-[11] hidden bg-[#cc5503] bg-[url('/images/background-image/about-orange-bg-mobile.webp')] bg-cover bg-center bg-no-repeat sm:bg-[url('/images/background-image/about-orange-bg.webp')] motion-reduce:block"
        aria-hidden
      />

      {/* Hardware-blurred 2D fractal orange cloud ink canvas sweeping directly over Beat 2 */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-[15] h-full w-full scale-[1.06] blur-[10px] motion-reduce:hidden"
        aria-hidden
      />

      {/* Crisp bokeh finish layer locked in once ink fills viewport */}
      <div
        data-orange-finish
        className="pointer-events-none absolute inset-0 z-[16] bg-[#cc5503] bg-[url('/images/background-image/about-orange-bg-mobile.webp')] bg-cover bg-center bg-no-repeat opacity-0 sm:bg-[url('/images/background-image/about-orange-bg.webp')] motion-reduce:hidden"
        aria-hidden
      />

      {/* Intro Beat 1: Hero subtitle */}
      <div
        data-rec-intro-1
        className="pointer-events-none absolute inset-0 z-[12] flex flex-col items-center justify-start px-6 pt-[15svh] text-center opacity-0 sm:pt-[14svh] motion-reduce:static motion-reduce:opacity-100 motion-reduce:py-10"
      >
        <h2
          data-gsap-reveal
          className="max-w-[28ch] font-[family-name:var(--font-poppins)] text-[clamp(1.35rem,2.7vw,2.55rem)] font-normal leading-[1.22] tracking-tight text-[#1a1a1a]"
        >
          <SplitJumpText segments={HERO_SUB_SEGMENTS} />
        </h2>
      </div>

      {/* Intro Beat 2: Journey of moments */}
      <div
        data-rec-intro-2
        className="pointer-events-none absolute inset-0 z-[12] flex flex-col items-center justify-start px-6 pt-[12svh] text-center opacity-0 sm:pt-[11svh] motion-reduce:static motion-reduce:mt-10 motion-reduce:bg-white motion-reduce:py-12 motion-reduce:opacity-100"
      >
        <p
          data-rec-rise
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
          data-rec-rise
          className="mt-4 max-w-[36rem] text-[clamp(0.95rem,1.4vw,1.1rem)] leading-[1.55] text-[#666]"
        >
          From an important academic distinction to industry recognition and
          conversations about hospitality&apos;s future, these are some of the
          moments along the way.
        </p>
      </div>

      {/* Doctorate Beat 1: The moment + three floating doctorate polaroids */}
      <div
        data-rec-beat-1
        className="pointer-events-none absolute inset-0 z-20 mx-auto flex w-full max-w-6xl flex-col items-center justify-center px-6 py-6 opacity-0 motion-reduce:static motion-reduce:opacity-100"
      >
        <p
          data-rec-rise
          className="inline-block -rotate-6 font-[family-name:var(--font-fasthand)] text-[clamp(2rem,4.5vw,60px)] leading-none text-white"
        >
          the moment
        </p>
        <h2
          data-gsap-reveal
          className="mt-3 font-[family-name:var(--font-poppins)] text-[clamp(1.45rem,3.3vw,52px)] leading-[1.06] font-normal tracking-tight text-white sm:mt-4"
        >
          <span className="block">
            <SplitJumpText segments={MOMENT_LINE_1} />
          </span>
          <span className="block">
            <SplitJumpText segments={MOMENT_LINE_2} />
          </span>
        </h2>

        <div className="relative z-10 mt-6 flex items-center justify-center sm:mt-10">
          {DOCTORATE_POLAROIDS.map((item, index) => (
            <div
              key={item.src}
              data-polaroid-card
              className={`relative will-change-transform ${index === 1 ? "z-20 -ml-[12vw] sm:-ml-24 lg:-ml-32" : ""
                } ${index === 2 ? "-ml-[12vw] sm:-ml-24 lg:-ml-32" : ""}`}
            >
              <div data-polaroid-float className="will-change-transform">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  className="h-auto w-[42vw] max-w-[340px] object-contain sm:w-[270px] lg:w-[320px] xl:w-[340px]"
                  sizes="(max-width: 640px) 42vw, 340px"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Doctorate Beat 2: Conferred statement */}
      <div
        data-rec-beat-2
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6 text-center opacity-0 motion-reduce:static motion-reduce:mt-16 motion-reduce:opacity-100"
      >
        <div className="mx-auto max-w-[880px]">
          <p
            data-rec-rise
            className="text-[16px] font-bold tracking-[0.06em] uppercase sm:text-[20px]"
          >
            2025 / ICFAI University, Gangtok
          </p>
          <h2
            data-gsap-reveal
            className="mx-auto mt-4 max-w-[30ch] font-[family-name:var(--font-poppins)] text-[clamp(1.25rem,2.4vw,30px)] leading-[1.32] font-normal text-white"
          >
            <SplitJumpText segments={CONFERRED_SEGMENTS} />
          </h2>
          <p
            data-rec-rise
            className="mx-auto mt-8 max-w-[38rem] text-[15px] leading-[1.6] font-normal text-white/95 sm:mt-12 sm:text-[19px]"
          >
            The recognition acknowledges his longstanding contributions to the
            hospitality industry and reflects a professional journey shaped by
            leadership, learning, and service.
          </p>
        </div>
      </div>

      {/* Smooth #ebebeb wash into Achievements */}
      <div
        data-paper-end
        className="pointer-events-none absolute inset-0 z-30 bg-[#ebebeb] opacity-0 motion-reduce:hidden"
        aria-hidden
      />

      {/* Beat 4: In-place Achievements with hover-revealed certificates */}
      <div
        data-rec-beat-4
        className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center px-6 py-6 text-left text-[#222] opacity-0 motion-reduce:static motion-reduce:pointer-events-auto motion-reduce:mt-20 motion-reduce:bg-[#ebebeb] motion-reduce:py-16 motion-reduce:opacity-100 lg:px-10"
      >
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_440px] lg:gap-12">
          <ul
            className="flex flex-col"
            onMouseLeave={() => setHoveredAchievement(null)}
          >
            {ACHIEVEMENTS.map((item, index) => {
              const isActive = hoveredAchievement === index;
              return (
                <li
                  key={item.title}
                  data-achieve-rise
                  onMouseEnter={() => setHoveredAchievement(index)}
                  onFocus={() => setHoveredAchievement(index)}
                  onBlur={() => setHoveredAchievement(null)}
                  tabIndex={0}
                  className={`flex cursor-pointer gap-4 rounded-xl border-t border-[#d0d0d0] px-3 py-4 transition-colors duration-200 focus:outline-none sm:gap-6 sm:px-4 sm:py-6 ${index === 0 ? "border-t-0" : ""
                    } ${isActive ? "bg-white/65" : "hover:bg-white/50"}`}
                >
                  <LaurelBadge label={item.badge} />
                  <div className="pt-0.5">
                    <h3
                      data-gsap-reveal
                      className={`text-[17px] font-semibold transition-colors duration-200 sm:text-xl ${isActive ? "text-[#cc5500]" : "text-[#111]"
                        }`}
                    >
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#777] sm:mt-2 sm:text-[15px]">
                      {item.body}
                    </p>
                  </div>
                </li>
              );
            })}
            <li data-achieve-rise className="px-3 pt-4 sm:px-4 sm:pt-8">
              <p
                className="font-[family-name:var(--font-fasthand)] text-2xl sm:text-3xl"
                style={{ color: accent }}
              >
                every milestone has a story.
              </p>
              <Image
                src="/images/background-image/recognition/04-Recognition-Diploma-Laurel.webp"
                alt=""
                width={2172}
                height={724}
                className="pointer-events-none mx-auto mt-3 h-auto w-full max-w-[340px] object-contain mix-blend-multiply select-none sm:hidden"
                sizes="340px"
                aria-hidden
              />
            </li>
          </ul>

          <div
            data-achieve-rise
            className="pointer-events-none relative mx-auto hidden h-full min-h-[420px] w-full max-w-[440px] items-center justify-center self-center sm:flex"
          >
            {/* Always-visible enlarged laurel illustration behind hover certificates */}
            <Image
              src="/images/background-image/recognition/04-Recognition-Diploma-Laurel.webp"
              alt=""
              width={2172}
              height={724}
              className={`pointer-events-none absolute top-1/2 left-1/2 z-0 h-auto w-[135%] max-w-[620px] -translate-x-1/2 -translate-y-1/2 object-contain mix-blend-multiply transition-opacity duration-300 select-none ${hoveredAchievement !== null ? "opacity-35" : "opacity-100"
                }`}
              sizes="620px"
              aria-hidden
            />

            <AnimatePresence mode="wait">
              {hoveredAchievement !== null ? (
                <motion.div
                  key={hoveredAchievement}
                  initial={{ opacity: 0, y: 18, scale: 0.94 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.96 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex items-center justify-center gap-4"
                >
                  {ACHIEVEMENTS[hoveredAchievement].images.map((img) => (
                    <Image
                      key={img.src}
                      src={img.src}
                      alt={img.alt}
                      width={img.width}
                      height={img.height}
                      className={img.className}
                    />
                  ))}
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
