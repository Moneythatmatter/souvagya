"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  createInkBuffer,
  renderOrangeInkClouds,
} from "@/components/about/orangeInkCanvas";
import { LaurelBadge } from "@/components/home/LaurelBadge";
import {
  SplitJumpText,
  type TextSegment,
} from "@/components/home/StoryScrollTrail";

gsap.registerPlugin(ScrollTrigger);

const accent = "#cc5500";

const ACHIEVEMENTS = [
  {
    badge: "HON.",
    title: "Honorary Doctorate",
    body: "ICFAI University, Sikkim. Recognising contributions to hospitality and tourism.",
  },
  {
    badge: "2019",
    title: "Excellence in Tourism & Hospitality",
    body: "Honorary Diploma presented at the 39th World Congress of Poets.",
  },
  {
    badge: "HON.",
    title: "Hotelier India Power List",
    body: "Recognized among influential professionals in the hospitality industry.",
  },
] as const;

const DOCTORATE_POLAROIDS = [
  {
    src: "/images/recognition-podium.png",
    alt: "Doctoral ceremony at ICFAI University",
    width: 541,
    height: 537,
  },
  {
    src: "/images/recognition-certificate.png",
    alt: "Receiving the doctoral certificate",
    width: 572,
    height: 490,
  },
  {
    src: "/images/recognition-gown.png",
    alt: "Dr. Souvagya Mohapatra in academic regalia",
    width: 573,
    height: 550,
  },
] as const;

const MOMENT_LINE_1: TextSegment[] = [{ text: "A lifetime in hospitality." }];
const MOMENT_LINE_2: TextSegment[] = [{ text: "A doctoral recognition." }];
const CONFERRED_SEGMENTS: TextSegment[] = [
  {
    text: "In November 2025, Dr. Souvagya Mohapatra was conferred a Doctorate in Philosophy (Ph.D.) in Hospitality and Tourism.",
  },
];
const DEGREE_LINE_1: TextSegment[] = [
  { text: "Doctorate in Philosophy in Hospitality" },
];
const DEGREE_LINE_2: TextSegment[] = [{ text: "and Tourism" }];

const INK_END_PROGRESS = 0.16;
const BEAT_1_ENTER_PROGRESS = 0.19;
const BEAT_1_EXIT_PROGRESS = 0.4;
const BEAT_2_ENTER_PROGRESS = 0.41;
const BEAT_2_EXIT_PROGRESS = 0.58;
const BEAT_3_ENTER_PROGRESS = 0.59;
const BEAT_3_EXIT_PROGRESS = 0.84;
const BEAT_4_ENTER_PROGRESS = 0.84;
const FLOAT_PHASES = [0, 0.34, 0.68];
const FLOAT_DURATIONS = [2.5, 2.85, 2.65];

function OrangeBokehLayers() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-0 bg-[#cc5503]" />
      {[12, 28, 44, 60, 76].map((left, i) => (
        <span
          key={left}
          className="absolute rounded-full bg-white/15 blur-3xl"
          style={{
            width: 120 + i * 40,
            height: 120 + i * 40,
            left: `${left}%`,
            top: `${8 + i * 14}%`,
          }}
        />
      ))}
    </div>
  );
}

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
          stagger: { amount: 0.36, from: "start" },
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
          duration: 0.6,
          stagger: rises.length > 1 ? 0.08 : 0,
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
        if (!shown) resetValues();
      },
    });
  };

  return { show, hide };
}

export function RecognitionDoctoralInkSection() {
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
      const beat1El = stage.querySelector<HTMLElement>("[data-rec-beat-1]");
      const beat2El = stage.querySelector<HTMLElement>("[data-rec-beat-2]");
      const beat3El = stage.querySelector<HTMLElement>("[data-rec-beat-3]");
      const beat4El = stage.querySelector<HTMLElement>("[data-rec-beat-4]");
      const paperEnd = stage.querySelector<HTMLElement>("[data-paper-end]");

      const polaroidFloats = beat1El
        ? Array.from(
            beat1El.querySelectorAll<HTMLElement>("[data-polaroid-float]"),
          )
        : [];
      const portraitHeading =
        beat3El?.querySelector<HTMLElement>("[data-portrait-heading]") ?? null;
      const portraitExpand =
        beat3El?.querySelector<HTMLElement>("[data-portrait-expand]") ?? null;

      if (orangeFinish) gsap.set(orangeFinish, { opacity: 0 });
      if (portraitHeading) gsap.set(portraitHeading, { y: 0, opacity: 1 });
      if (portraitExpand) gsap.set(portraitExpand, { y: 0, scale: 1 });
      if (paperEnd) gsap.set(paperEnd, { opacity: 0 });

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

      const beat1 = createStageBeat(
        beat1El,
        "[data-rec-rise], [data-polaroid-card]",
        0.94,
      );
      const beat2 = createStageBeat(beat2El, "[data-rec-rise]");
      const beat3 = createStageBeat(
        beat3El,
        "[data-rec-rise], [data-portrait-image]",
      );
      const beat4 = createStageBeat(beat4El, "[data-achieve-rise]");
      if (!beat1 || !beat2 || !beat3 || !beat4) return;

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: () => {
          const p = tl.progress();
          progress = p;

          if (p >= BEAT_1_ENTER_PROGRESS && p < BEAT_1_EXIT_PROGRESS) {
            beat1.show();
          } else {
            beat1.hide(p >= BEAT_1_EXIT_PROGRESS);
          }

          if (p >= BEAT_2_ENTER_PROGRESS && p < BEAT_2_EXIT_PROGRESS) {
            beat2.show();
          } else {
            beat2.hide(p >= BEAT_2_EXIT_PROGRESS);
          }

          if (p >= BEAT_3_ENTER_PROGRESS && p < BEAT_3_EXIT_PROGRESS) {
            beat3.show();
          } else {
            beat3.hide(p >= BEAT_3_EXIT_PROGRESS);
          }

          if (p >= BEAT_4_ENTER_PROGRESS) {
            beat4.show();
          } else {
            beat4.hide(false);
          }
        },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 6.0)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          refreshPriority: 0,
          invalidateOnRefresh: true,
        },
      });

      tl.to({}, { duration: 1 }, 0);

      // Lock in solid #cc5503 bokeh finish once ink cloud sweep fills viewport
      if (orangeFinish) {
        tl.to(
          orangeFinish,
          { opacity: 1, duration: 0.045, ease: "sine.inOut" },
          0.135,
        );
      }

      // Beat 3 expansion: lift heading cleanly while recognition portrait expands full-viewport
      if (portraitHeading) {
        tl.to(
          portraitHeading,
          { y: -56, opacity: 0, duration: 0.05, ease: "power2.inOut" },
          0.68,
        );
      }
      if (portraitExpand && beat3El) {
        const measurePortraitTarget = () => {
          const beatW = beat3El.offsetWidth;
          const beatH = beat3El.offsetHeight;
          const imgW = Math.max(1, portraitExpand.offsetWidth);
          const imgH = Math.max(1, portraitExpand.offsetHeight);

          let topWithinBeat = 0;
          let el: HTMLElement | null = portraitExpand;
          while (el && el !== beat3El) {
            topWithinBeat += el.offsetTop;
            el = el.offsetParent as HTMLElement | null;
          }

          const scale = Math.max(beatW / imgW, beatH / imgH) * 1.02;
          const scaledH = imgH * scale;
          const extraH = Math.max(0, scaledH - beatH);
          const imgCenterY = topWithinBeat + imgH / 2;
          const y = beatH / 2 - imgCenterY + extraH * 0.28;
          return { scale, y };
        };

        tl.to(
          portraitExpand,
          {
            scale: () => measurePortraitTarget().scale,
            y: () => measurePortraitTarget().y,
            force3D: true,
            duration: 0.1,
            ease: "sine.inOut",
          },
          0.68,
        );
      }

      // Crossfade smoothly into #ebebeb right as Achievements (Beat 4) enters
      if (paperEnd) {
        tl.to(
          paperEnd,
          { opacity: 1, duration: 0.065, ease: "sine.inOut" },
          0.775,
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
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-white px-6 py-0 text-center text-white lg:h-[100svh] lg:px-10 motion-reduce:block motion-reduce:h-auto motion-reduce:py-20"
    >
      {/* Reduced-motion orange bokeh backdrop */}
      <div className="hidden motion-reduce:block">
        <OrangeBokehLayers />
      </div>

      {/* Hardware-blurred 2D fractal orange cloud ink canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.06] blur-[10px] motion-reduce:hidden"
        aria-hidden
      />

      {/* Solid #cc5503 bokeh finish layer locked in once ink fills viewport */}
      <div
        data-orange-finish
        className="pointer-events-none absolute inset-0 opacity-0 motion-reduce:hidden"
        aria-hidden
      >
        <OrangeBokehLayers />
      </div>

      {/* Beat 1: The moment + three floating doctorate polaroids */}
      <div
        data-rec-beat-1
        className="relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center justify-center py-6 motion-reduce:opacity-100"
      >
        <p
          data-rec-rise
          className="inline-block -rotate-6 font-[family-name:var(--font-fasthand)] text-[clamp(2rem,4.5vw,60px)] leading-none text-white"
        >
          the moment
        </p>
        <h2
          data-gsap-reveal
          className="mt-3 font-[family-name:var(--font-poppins)] text-[clamp(1.45rem,3.3vw,52px)] leading-[1.06] font-bold tracking-tight text-white sm:mt-4"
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
              className={`relative will-change-transform ${
                index === 1 ? "z-20 -ml-[12vw] sm:-ml-24 lg:-ml-32" : ""
              } ${index === 2 ? "-ml-[12vw] sm:-ml-24 lg:-ml-32" : ""}`}
            >
              <div data-polaroid-float className="will-change-transform">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  className="h-auto max-h-[26svh] w-[38vw] object-contain sm:max-h-[32svh] sm:w-[32vw] lg:max-h-[38svh] lg:w-[min(32vw,440px)]"
                  sizes="(max-width: 1023px) 42vw, 440px"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Beat 2: Conferral announcement */}
      <div
        data-rec-beat-2
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center opacity-0 motion-reduce:static motion-reduce:mt-16 motion-reduce:opacity-100"
      >
        <div className="mx-auto max-w-4xl">
          <p
            data-rec-rise
            className="text-[16px] font-bold tracking-[0.06em] uppercase sm:text-[20px]"
          >
            2025 / ICFAI University, Gangtok
          </p>
          <h2
            data-gsap-reveal
            className="mx-auto mt-4 max-w-[30ch] font-[family-name:var(--font-poppins)] text-[clamp(1.25rem,2.4vw,30px)] leading-[1.32] font-bold text-white"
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

      {/* Beat 3: Doctorate degree + full-viewport scaling portrait */}
      <div
        data-rec-beat-3
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 py-6 text-center opacity-0 motion-reduce:static motion-reduce:mt-16 motion-reduce:opacity-100"
      >
        <div
          data-portrait-heading
          className="mx-auto max-w-[1100px] will-change-transform"
        >
          <p
            data-rec-rise
            className="text-[clamp(1.75rem,3.6vw,52px)] leading-none font-bold"
          >
            2025
          </p>
          <h2
            data-gsap-reveal
            className="mt-3 font-[family-name:var(--font-poppins)] text-[clamp(1.35rem,3vw,46px)] leading-[1.1] font-bold text-white"
          >
            <span className="block lg:whitespace-nowrap">
              <SplitJumpText segments={DEGREE_LINE_1} />
            </span>
            <span className="block">
              <SplitJumpText segments={DEGREE_LINE_2} />
            </span>
          </h2>
        </div>

        <div data-portrait-image className="mt-6 will-change-transform sm:mt-8">
          <div
            data-portrait-expand
            className="relative mx-auto origin-center will-change-transform"
          >
            <Image
              src="/images/recognition-portrait.jpg"
              alt="Dr. Souvagya Mohapatra"
              width={622}
              height={933}
              className="mx-auto h-auto w-[min(74vw,34svh,400px)]"
              sizes="100vw"
            />
          </div>
        </div>
      </div>

      {/* Smooth #ebebeb wash over zoomed portrait into Achievements */}
      <div
        data-paper-end
        className="pointer-events-none absolute inset-0 z-30 bg-[#ebebeb] opacity-0 motion-reduce:hidden"
        aria-hidden
      />

      {/* Beat 4: In-place Achievements + Certificate collage */}
      <div
        data-rec-beat-4
        className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center px-6 py-6 text-left text-[#222] opacity-0 motion-reduce:static motion-reduce:mt-20 motion-reduce:bg-[#ebebeb] motion-reduce:py-16 motion-reduce:opacity-100 lg:px-10"
      >
        <div className="mx-auto grid w-full max-w-6xl items-center gap-8 lg:grid-cols-[minmax(0,1fr)_380px] lg:gap-12">
          <ul className="flex flex-col">
            {ACHIEVEMENTS.map((item, index) => (
              <li
                key={item.title}
                data-achieve-rise
                className={`flex gap-4 border-t border-[#d0d0d0] py-4 sm:gap-6 sm:py-6 ${
                  index === 0 ? "border-t-0 pt-0" : ""
                }`}
              >
                <LaurelBadge label={item.badge} />
                <div className="pt-0.5">
                  <h3
                    data-gsap-reveal
                    className="text-[17px] font-semibold text-[#111] sm:text-xl"
                  >
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-[#777] sm:mt-2 sm:text-[15px]">
                    {item.body}
                  </p>
                </div>
              </li>
            ))}
            <li data-achieve-rise className="pt-4 sm:pt-8">
              <p
                className="font-[family-name:var(--font-fasthand)] text-2xl sm:text-3xl"
                style={{ color: accent }}
              >
                every milestone has a story.
              </p>
              <Image
                src="/images/background-image/recognition/04-Recognition-Diploma-Laurel.png"
                alt=""
                width={2172}
                height={724}
                className="pointer-events-none mx-auto mt-3 h-auto w-full max-w-[340px] object-contain mix-blend-multiply select-none sm:mt-4 sm:max-w-[460px] lg:max-w-[540px]"
                sizes="(max-width: 640px) 340px, (max-width: 1024px) 460px, 540px"
                aria-hidden
              />
            </li>
          </ul>

          <div
            data-achieve-rise
            className="relative mx-auto hidden h-[520px] w-full max-w-[380px] origin-center sm:block sm:scale-90 lg:h-[580px] lg:scale-95 xl:scale-100"
          >
            <Image
              src="/images/recognition-cert-doctorate.png"
              alt="ICFAI University doctorate certificate"
              width={211}
              height={281}
              className="absolute top-2 left-4 h-auto w-[166px] shadow-[0_12px_28px_rgba(0,0,0,0.14)]"
            />
            <Image
              src="/images/recognition-cert-lifetime.png"
              alt="ICFAI lifetime achievement award"
              width={148}
              height={276}
              className="absolute top-0 left-[180px] z-10 h-auto w-[132px] rotate-[2deg] shadow-[0_12px_28px_rgba(0,0,0,0.16)]"
            />
            <Image
              src="/images/recognition-cert-poets.png"
              alt="39th World Congress of Poets honorary diploma"
              width={215}
              height={300}
              className="absolute top-[198px] left-1/2 z-20 h-auto w-[178px] -translate-x-1/2 shadow-[0_14px_30px_rgba(0,0,0,0.14)]"
            />
            <Image
              src="/images/recognition-cert-hotelier.png"
              alt="Hotelier India certificate of appreciation, 2018"
              width={270}
              height={193}
              className="absolute bottom-0 left-1/2 z-30 h-auto w-[278px] -translate-x-1/2 shadow-[0_16px_34px_rgba(0,0,0,0.16)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
