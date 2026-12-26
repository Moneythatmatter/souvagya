"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { Fragment, type ReactNode, useEffect, useRef, useState } from "react";
import {
  SplitJumpText,
  type TextSegment,
  TrailNode,
} from "@/components/home/StoryScrollTrail";
import { BoardroomContent } from "./AboutBoardroomSection";
import {
  type AboutRegion,
  COUNTRIES_STATEMENT,
  CountriesBackdropGlow,
  CountriesGrid,
} from "./AboutCountriesSection";
import {
  applySweepArcFrame,
  PHILOSOPHY_BEAT_1,
  PHILOSOPHY_BEAT_2,
  RIGHT_TRAIL_ITEMS,
} from "./AboutPhilosophySection";
import { createInkBuffer, renderOrangeInkClouds } from "./orangeInkCanvas";

gsap.registerPlugin(ScrollTrigger);

const MOBILE_BEAT1_EXIT_PROGRESS = 0.08;
const INTRO_EXIT_PROGRESS = 0.165;
const GRID_ENTER_PROGRESS = 0.185;
const GRID_EXIT_PROGRESS = 0.275;
const BEAT_ENTER_PROGRESS = 0.29;
const BEAT_EXIT_PROGRESS = 0.375;
const INK_START_PROGRESS = 0.37;
const INK_SPAN_PROGRESS = 0.07;
const CAREER_ENTER_PROGRESS = 0.555;
const CAREER_EXIT_PROGRESS = 0.64;
const ATMOSPHERE_ENTER_PROGRESS = 0.655;
const ATMOSPHERE_EXIT_PROGRESS = 0.72;
const TODAY_ENTER_PROGRESS = 0.735;
const TODAY_EXIT_PROGRESS = 0.855;
const COUNTRIES_ENTER_PROGRESS = 0.855;
const COUNTRIES_EXIT_PROGRESS = 0.925;
const BOARDROOM_ENTER_PROGRESS = 0.945;
const FLOAT_PHASES = [0, 0.27, 0.54, 0.81];
const FLOAT_DURATIONS = [2.4, 2.8, 2.6, 3.0];

const GROUND_UP_STATEMENT: TextSegment[] = [
  {
    text: "Along the way, he gained experience across operations, marketing, business development and leadership, building an understanding of hospitality ",
  },
  {
    text: "from the ground up.",
    italic: true,
  },
];

const CAREER_LINES: TextSegment[][] = [
  [{ text: "Souvagya Mohapatra began his career with The Oberoi Group" }],
  [{ text: "before joining MAYFAIR Hotels & Resorts in 1994. Over 26 years, he" }],
  [{ text: "rose to Executive Director, contributing to the group's growth from" }],
  [{ text: "a single property to twelve luxury hotels and resorts." }],
];

const ATMOSPHERE_LINES: TextSegment[][] = [
  [{ text: "In 2021, he began a new chapter as Managing Director – South Asia at" }],
  [{ text: "Atmosphere Hotels & Resorts, leading its expansion across India," }],
  [{ text: "Nepal, Bhutan, and Sri Lanka. Today, he continues to shape the region's" }],
  [{ text: "luxury hospitality landscape through strategic growth, partnerships," }],
  [{ text: "and new opportunities." }],
];

const TODAY_LINES: TextSegment[][] = [
  [{ text: "Today, he serves as Managing Director" }],
  [{ text: "– South Asia at Atmosphere Core." }],
];

function SplitLines({
  lines,
  desktopOnlyBreaks = true,
}: {
  lines: TextSegment[][];
  desktopOnlyBreaks?: boolean;
}) {
  return (
    <>
      {lines.map((segments, idx) => (
        <Fragment key={idx}>
          <SplitJumpText segments={segments} />
          {idx < lines.length - 1 ? (
            <>
              <br className={desktopOnlyBreaks ? "hidden lg:block" : undefined} />{" "}
            </>
          ) : null}
        </Fragment>
      ))}
    </>
  );
}

export function AboutGroundUpSection({
  accent,
  regions,
  children,
}: {
  accent: string;
  regions: AboutRegion[];
  children?: ReactNode;
}) {
  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [boardroomActive, setBoardroomActive] = useState(false);

  useEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!outer || !stage || !canvas) return;

    const grid = stage.querySelector<HTMLElement>("[data-groundup-grid]");
    const gridCopy = grid?.querySelector<HTMLElement>("[data-grid-copy]") ?? null;
    const gridFigure = grid?.querySelector<HTMLElement>("[data-grid-figure]") ?? null;
    const mobileBeat1 = stage.querySelector<HTMLElement>("[data-mobile-beat1]");
    const introStage = stage.querySelector<HTMLElement>("[data-groundup-intro]");
    const introBackdrop = stage.querySelector<HTMLElement>("[data-intro-backdrop]");
    const introSub = introStage?.querySelector<HTMLElement>("[data-intro-sub]") ?? null;
    const rightEls = Array.from(stage.querySelectorAll<HTMLElement>("[data-arc-right]"));
    const topBlend = stage.querySelector<HTMLElement>("[data-top-blend]");
    const beat = stage.querySelector<HTMLElement>("[data-groundup-beat]");
    const beatBackdrop =
      beat?.querySelector<HTMLElement>("[data-beat-backdrop]") ?? null;
    const chars = beat
      ? Array.from(beat.querySelectorAll<HTMLElement>("[data-char]"))
      : [];
    const orangeFinish = stage.querySelector<HTMLElement>("[data-orange-finish]");
    const thirtyWrap = stage.querySelector<HTMLElement>("[data-thirty-stage]");
    const thirtyPortrait = stage.querySelector<HTMLElement>("[data-thirty-portrait]");
    const thirtyParallax = stage.querySelector<HTMLElement>("[data-thirty-parallax]");
    const careerBeat = stage.querySelector<HTMLElement>("[data-career-beat]");
    const atmosphereBeat = stage.querySelector<HTMLElement>("[data-atmosphere-beat]");
    const todayBeat = stage.querySelector<HTMLElement>("[data-today-beat]");
    const countriesBg = stage.querySelector<HTMLElement>("[data-countries-bg]");
    const countriesStage = stage.querySelector<HTMLElement>("[data-countries-stage]");
    const boardroomStage = stage.querySelector<HTMLElement>("[data-boardroom-stage]");

    if (!grid || !beat || chars.length === 0 || !thirtyWrap) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx2d = canvas.getContext("2d");
    const inkBuffer = createInkBuffer();
    if (!ctx2d || !inkBuffer) return;

    let cssW = stage.clientWidth;
    let cssH = stage.clientHeight;
    let progress = 0;
    let activeInkStart = INK_START_PROGRESS;
    let activeInkSpan = INK_SPAN_PROGRESS;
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
      const inkProgress = (progress - activeInkStart) / activeInkSpan;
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

    const setupTimeline = (isMobile: boolean) => {
      const offset = isMobile ? 0.1 : 0;
      const scaleFactor = isMobile ? 0.9 : 1;
      const t = (x: number) => offset + x * scaleFactor;
      const d = (dur: number) => dur * scaleFactor;

      activeInkStart = t(INK_START_PROGRESS);
      activeInkSpan = d(INK_SPAN_PROGRESS);

      const createCharBeat = (
        container: HTMLElement,
        nodeChars: HTMLElement[],
        companions: HTMLElement[] = [],
      ) => {
        let shown = false;
        gsap.set(container, { opacity: 0, y: 0 });
        gsap.set(nodeChars, { y: 36, opacity: 0 });
        if (companions.length > 0) {
          gsap.set(companions, { y: 44, opacity: 0, scale: 0.94 });
        }

        const show = () => {
          if (shown) return;
          shown = true;
          const targets = [container, ...companions, ...nodeChars];
          gsap.killTweensOf(targets);
          gsap.set(container, { opacity: 1, y: 0 });
          gsap.fromTo(
            nodeChars,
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
          if (companions.length > 0) {
            gsap.fromTo(
              companions,
              { y: 44, opacity: 0, scale: 0.94 },
              {
                y: 0,
                opacity: 1,
                scale: 1,
                duration: 0.65,
                stagger: companions.length > 1 ? 0.1 : 0,
                ease: "power2.out",
                overwrite: true,
              },
            );
          }
        };

        const hide = (upward: boolean) => {
          if (!shown) return;
          shown = false;
          const targets = [container, ...companions, ...nodeChars];
          gsap.killTweensOf(targets);
          gsap.to(container, {
            opacity: 0,
            y: upward ? -24 : 0,
            duration: 0.22,
            ease: "power2.out",
            onComplete: () => {
              if (!shown) {
                gsap.set(container, { y: 0 });
                gsap.set(nodeChars, { y: 36, opacity: 0 });
                if (companions.length > 0) {
                  gsap.set(companions, { y: 44, opacity: 0, scale: 0.94 });
                }
              }
            },
          });
        };

        return { show, hide };
      };

      const initCharBeat = (
        container: HTMLElement | null,
        companions: HTMLElement[] = [],
      ) => {
        if (!container) return null;
        const nodeChars = Array.from(container.querySelectorAll<HTMLElement>("[data-char]"));
        return nodeChars.length > 0
          ? createCharBeat(container, nodeChars, companions)
          : null;
      };

      const todayHeading = todayBeat?.querySelector<HTMLElement>("[data-today-heading]") ?? null;
      const todayImage = todayBeat?.querySelector<HTMLElement>("[data-today-image]") ?? null;
      const todayExpand = todayBeat?.querySelector<HTMLElement>("[data-today-expand]") ?? null;
      const countryCards = countriesStage
        ? Array.from(countriesStage.querySelectorAll<HTMLElement>("[data-country-card]"))
        : [];
      const countryFloats = countriesStage
        ? Array.from(countriesStage.querySelectorAll<HTMLElement>("[data-country-float]"))
        : [];

      if (orangeFinish) gsap.set(orangeFinish, { opacity: 0 });
      gsap.set(thirtyWrap, { opacity: 0, y: 22 });
      if (thirtyPortrait) gsap.set(thirtyPortrait, { y: 68, opacity: 0, scale: 0.94 });
      if (thirtyParallax) gsap.set(thirtyParallax, { y: 0, scale: 1 });
      if (todayHeading) gsap.set(todayHeading, { y: 0, opacity: 1 });
      if (todayExpand) gsap.set(todayExpand, { y: 0, scale: 1 });
      if (countriesBg) {
        gsap.set(countriesBg, { opacity: 0, backgroundColor: "#f4f4f4" });
      }

      const boardroomCopy =
        boardroomStage?.querySelector<HTMLElement>("[data-boardroom-copy]") ?? null;
      const boardroomFigure =
        boardroomStage?.querySelector<HTMLElement>("[data-boardroom-figure]") ?? null;
      const boardroomBackdrop =
        boardroomStage?.querySelector<HTMLElement>("[data-boardroom-backdrop]") ??
        null;
      const boardroomParts = [
        boardroomCopy,
        boardroomFigure,
        boardroomBackdrop,
      ].filter((el): el is HTMLElement => el !== null);

      let boardroomShown = false;
      if (boardroomStage) {
        gsap.set(boardroomStage, { opacity: 0, y: 0 });
        gsap.set(boardroomParts, { y: 40, opacity: 0 });
      }

      const showBoardroom = () => {
        if (!boardroomStage || boardroomShown) return;
        boardroomShown = true;
        setBoardroomActive(true);
        gsap.killTweensOf([boardroomStage, ...boardroomParts]);
        gsap.set(boardroomStage, { opacity: 1, y: 0 });
        gsap.fromTo(
          boardroomParts,
          { y: 40, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.12,
            ease: "power2.out",
            overwrite: true,
          },
        );
      };

      const hideBoardroom = () => {
        if (!boardroomStage || !boardroomShown) return;
        boardroomShown = false;
        setBoardroomActive(false);
        gsap.killTweensOf([boardroomStage, ...boardroomParts]);
        gsap.to(boardroomStage, {
          opacity: 0,
          duration: 0.22,
          ease: "power2.out",
          onComplete: () => {
            if (!boardroomShown) {
              gsap.set(boardroomParts, { y: 40, opacity: 0 });
            }
          },
        });
      };

      // Continuous weightless float loop for country illustrations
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

      const mobileBeat1Ctrl = isMobile ? initCharBeat(mobileBeat1) : null;
      const introBeat = initCharBeat(introStage, introSub ? [introSub] : []);
      if (introBackdrop) gsap.set(introBackdrop, { opacity: 0 });
      gsap.set(rightEls, {
        xPercent: -50,
        yPercent: -50,
        scale: 0,
        opacity: 0,
      });

      const gridCompanions = [gridCopy, gridFigure].filter(
        (el): el is HTMLElement => el !== null,
      );

      const beatSpecs = [
        {
          enter: t(GRID_ENTER_PROGRESS),
          exit: t(GRID_EXIT_PROGRESS),
          ctrl: initCharBeat(grid, gridCompanions),
        },
        {
          enter: t(BEAT_ENTER_PROGRESS),
          exit: t(BEAT_EXIT_PROGRESS),
          ctrl: createCharBeat(beat, chars, beatBackdrop ? [beatBackdrop] : []),
        },
        {
          enter: t(CAREER_ENTER_PROGRESS),
          exit: t(CAREER_EXIT_PROGRESS),
          ctrl: initCharBeat(careerBeat),
        },
        {
          enter: t(ATMOSPHERE_ENTER_PROGRESS),
          exit: t(ATMOSPHERE_EXIT_PROGRESS),
          ctrl: initCharBeat(atmosphereBeat),
        },
        {
          enter: t(TODAY_ENTER_PROGRESS),
          exit: t(TODAY_EXIT_PROGRESS),
          ctrl: initCharBeat(todayBeat, todayImage ? [todayImage] : []),
        },
        {
          enter: t(COUNTRIES_ENTER_PROGRESS),
          exit: t(COUNTRIES_EXIT_PROGRESS),
          ctrl: initCharBeat(countriesStage, countryCards),
        },
      ];

      let mobileBeat1Active = false;
      let introActive = false;

      const showIntro = () => {
        if (!introBeat || introActive) return;
        introActive = true;
        introBeat.show();
        if (introBackdrop) {
          gsap.to(introBackdrop, {
            opacity: 1,
            duration: 0.45,
            ease: "power2.out",
            overwrite: true,
          });
        }
      };

      const hideIntro = (upward: boolean) => {
        if (!introBeat || !introActive) return;
        introActive = false;
        introBeat.hide(upward);
        if (introBackdrop) {
          gsap.to(introBackdrop, {
            opacity: 0,
            duration: 0.22,
            ease: "power2.out",
            overwrite: true,
          });
        }
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: () => {
          const p = tl.progress();
          const rect = stage.getBoundingClientRect();

          if (mobileBeat1Ctrl) {
            const inMobileBeat1Window =
              p < MOBILE_BEAT1_EXIT_PROGRESS &&
              rect.top <= window.innerHeight * 0.75;
            if (inMobileBeat1Window) {
              if (!mobileBeat1Active) {
                mobileBeat1Active = true;
                mobileBeat1Ctrl.show();
              }
            } else if (mobileBeat1Active) {
              mobileBeat1Active = false;
              mobileBeat1Ctrl.hide(p >= MOBILE_BEAT1_EXIT_PROGRESS);
            }
          }

          const inIntroWindow = isMobile
            ? p >= offset && p < t(INTRO_EXIT_PROGRESS)
            : p < t(INTRO_EXIT_PROGRESS) &&
            rect.top <= window.innerHeight * 0.75;
          if (inIntroWindow) {
            showIntro();
          } else {
            hideIntro(p >= t(INTRO_EXIT_PROGRESS));
          }

          beatSpecs.forEach(({ enter, exit, ctrl }) => {
            if (!ctrl) return;
            if (p >= enter && p < exit) {
              ctrl.show();
            } else {
              ctrl.hide(p >= exit);
            }
          });

          if (p >= t(BOARDROOM_ENTER_PROGRESS)) {
            showBoardroom();
          } else {
            hideBoardroom();
          }
        },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${window.innerHeight * (isMobile ? 11.0 : 9.8)}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onUpdate: (self) => {
            progress = self.progress;
          },
        },
      });

      // Stage 0 (t(0) -> t(0.16)): Sweep right-to-left trailing photos across the lower half
      rightEls.forEach((el, i) => {
        const laneY = RIGHT_TRAIL_ITEMS[i]?.laneY ?? 0.08;
        const proxy = { p: 0 };
        tl.to(
          proxy,
          {
            p: 1,
            duration: d(0.055),
            onUpdate: () => {
              applySweepArcFrame(
                el,
                proxy.p,
                laneY,
                -1,
                stage.offsetWidth,
                stage.offsetHeight,
              );
            },
          },
          t(i * 0.0105),
        );
      });

      if (topBlend) {
        tl.to(topBlend, { opacity: 0, duration: d(0.06), ease: "sine.inOut" }, t(0.36));
      }

      // Blend smoothly into sharp about-orange-bg.webp as the cloud front reaches the top
      if (orangeFinish) {
        tl.to(orangeFinish, { opacity: 1, duration: d(0.03), ease: "sine.inOut" }, t(0.415));
      }

      // Stage 3: Reveal 30+ Years text & portrait as the orange ink rises (no empty orange screen)
      tl.to(
        thirtyWrap,
        { opacity: 1, y: 0, duration: d(0.035), ease: "power2.out" },
        t(0.395),
      );
      if (thirtyPortrait) {
        tl.to(
          thirtyPortrait,
          { y: 0, opacity: 1, scale: 1, duration: d(0.035), ease: "power2.out" },
          t(0.395),
        );
      }

      tl.to(
        thirtyWrap,
        { opacity: 0, y: -90, duration: d(0.035), ease: "power2.in" },
        t(0.525),
      );
      if (thirtyParallax) {
        tl.to(
          thirtyParallax,
          { y: 44, scale: 1.03, duration: d(0.035), ease: "sine.inOut" },
          t(0.525),
        );
      }

      // Stage 6 expansion: Lift headline cleanly while the meeting photo expands edge-to-edge
      if (todayHeading) {
        tl.to(
          todayHeading,
          { y: -56, opacity: 0, duration: d(0.03), ease: "power2.inOut" },
          t(0.77),
        );
      }
      if (todayExpand && todayBeat) {
        const measureTodayTarget = () => {
          const beatW = todayBeat.offsetWidth;
          const beatH = todayBeat.offsetHeight;
          const imgW = Math.max(1, todayExpand.offsetWidth);
          const imgH = Math.max(1, todayExpand.offsetHeight);

          let topWithinBeat = 0;
          let el: HTMLElement | null = todayExpand;
          while (el && el !== todayBeat) {
            topWithinBeat += el.offsetTop;
            el = el.offsetParent as HTMLElement | null;
          }

          const scale = Math.max(beatW / imgW, beatH / imgH) * 1.02;
          const scaledH = imgH * scale;
          const extraH = Math.max(0, scaledH - beatH);
          const imgCenterY = topWithinBeat + imgH / 2;
          // Center vertically, then nudge down by 30% of excess height to keep top framing intact with zero bottom residue
          const y = beatH / 2 - imgCenterY + extraH * 0.3;

          return { scale, y };
        };

        tl.to(
          todayExpand,
          {
            scale: () => measureTodayTarget().scale,
            y: () => measureTodayTarget().y,
            force3D: true,
            duration: d(0.05),
            ease: "sine.inOut",
          },
          t(0.77),
        );
      }

      // Crossfade seamlessly from full-width meeting photo into #f4f4f4,
      // then shift backgroundColor from #f4f4f4 -> #ececec for Outside the boardroom
      if (countriesBg) {
        tl.to(countriesBg, { opacity: 1, duration: d(0.035), ease: "sine.inOut" }, t(0.82))
          .to(
            countriesBg,
            { backgroundColor: "#ececec", duration: d(0.055), ease: "sine.inOut" },
            t(0.905),
          );
      }
      tl.to({}, { duration: d(0.04) }, t(0.96));

      ScrollTrigger.create({
        trigger: stage,
        start: "top 75%",
        end: "bottom top",
        invalidateOnRefresh: true,
        refreshPriority: 1,
        onEnter: () => {
          if (mobileBeat1Ctrl) {
            if (
              tl.progress() < MOBILE_BEAT1_EXIT_PROGRESS &&
              !mobileBeat1Active
            ) {
              mobileBeat1Active = true;
              mobileBeat1Ctrl.show();
            }
          } else if (
            introBeat &&
            tl.progress() < t(INTRO_EXIT_PROGRESS)
          ) {
            showIntro();
          }
        },
        onLeaveBack: () => {
          if (mobileBeat1Ctrl && mobileBeat1Active) {
            mobileBeat1Active = false;
            mobileBeat1Ctrl.hide(false);
          }
          hideIntro(false);
        },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    };

    mm.add("(max-width: 639px)", () => setupTimeline(true));
    mm.add("(min-width: 640px)", () => setupTimeline(false));

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      visibilityObserver.disconnect();
      ro.disconnect();
      mm.revert();
    };
  }, []);

  return (
    <div ref={outerRef} className="relative overflow-x-clip">
      <section
        ref={stageRef}
        className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#e5e5e5] bg-cover bg-center bg-no-repeat px-6 py-0 lg:h-[100svh] lg:px-10 lg:py-0"
        style={{
          backgroundImage: "url('/images/background-image/about-bg.webp')",
        }}
      >
        {/* Hardware-blurred 2D fractal orange cloud ink canvas */}
        <canvas
          ref={canvasRef}
          className="pointer-events-none absolute inset-0 h-full w-full scale-[1.06] blur-[10px] motion-reduce:hidden"
          aria-hidden
        />

        {/* Crisp bokeh finish layer for the orange stages */}
        <div
          data-orange-finish
          className="pointer-events-none absolute inset-0 bg-[#cc5503] bg-cover bg-center bg-no-repeat opacity-0 motion-reduce:hidden"
          style={{
            backgroundImage: "url('/images/background-image/about-orange-bg.webp')",
          }}
          aria-hidden
        />

        {/* Soft top edge blend into Philosophy section above (fades out as orange ink rises) */}
        <div
          data-top-blend
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-[#e5e5e5] to-transparent"
          aria-hidden
        />

        {/* Mobile-only Beat 1 (no image trail); fades cleanly into Beat 2 right-sweep in place */}
        <div
          data-mobile-beat1
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-8 px-6 text-center opacity-0 sm:hidden motion-reduce:hidden"
        >
          <h2 className="relative z-10 max-w-[22ch] font-[family-name:var(--font-poppins)] text-[clamp(1.65rem,6.5vw,2.1rem)] font-semibold leading-[1.14] tracking-tight text-[#111]">
            <SplitJumpText segments={PHILOSOPHY_BEAT_1} />
          </h2>
          <Image
            src="/images/new-background-images/01-Beachfront-Resort-and-Palms.webp"
            alt=""
            width={2146}
            height={732}
            className="pointer-events-none relative z-0 h-auto w-[112%] max-w-none opacity-85 mix-blend-multiply select-none"
            sizes="100vw"
            aria-hidden
          />
        </div>

        {/* Stage 0: Philosophy beat 2 + right-sweeping trailing images transitioning straight into Stage 1 */}
        <div
          data-intro-backdrop
          className="pointer-events-none absolute bottom-0 -left-[8%] z-[2] w-[138%] max-w-none opacity-0 sm:left-0 sm:w-[78%] sm:max-w-[960px] lg:w-[68%] xl:w-[64%] motion-reduce:hidden"
          aria-hidden
        >
          <Image
            src="/images/new-background-images/02-City-Hotel-and-Reflecting-Pool.webp"
            alt=""
            width={1942}
            height={809}
            className="h-auto w-full object-contain object-left-bottom mix-blend-multiply select-none sm:[mask-image:linear-gradient(to_right,#000_78%,transparent_100%)] sm:[-webkit-mask-image:linear-gradient(to_right,#000_78%,transparent_100%)]"
            sizes="(max-width: 640px) 138vw, (max-width: 1024px) 95vw, 66vw"
            aria-hidden
          />
        </div>
        <div
          data-intro-backdrop
          className="pointer-events-none absolute bottom-0 -left-[8%] z-[2] w-[138%] max-w-none opacity-0 sm:left-0 sm:w-[78%] sm:max-w-[960px] lg:w-[68%] xl:w-[64%] motion-reduce:hidden"
          aria-hidden
        >
          <Image
            src="/images/new-background-images/02-City-Hotel-and-Reflecting-Pool.webp"
            alt=""
            width={1942}
            height={809}
            className="h-auto w-full object-contain object-left-bottom mix-blend-multiply select-none sm:[mask-image:linear-gradient(to_right,#000_78%,transparent_100%)] sm:[-webkit-mask-image:linear-gradient(to_right,#000_78%,transparent_100%)]"
            sizes="(max-width: 640px) 138vw, (max-width: 1024px) 95vw, 66vw"
            aria-hidden
          />
        </div>
        {RIGHT_TRAIL_ITEMS.map((item, i) => (
          <TrailNode key={`right-trail-${i}`} item={item} attr="data-arc-right" />
        ))}
        <div
          data-groundup-intro
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-start px-6 pt-[15svh] text-center opacity-0 sm:pt-[14svh] motion-reduce:hidden"
        >
          <p className="max-w-[30ch] font-['Times_New_Roman',Times,serif] text-[1.65rem] font-medium leading-[1.28] tracking-tight text-[#444] sm:text-[clamp(1.3rem,2.6vw,2.35rem)] sm:leading-[1.3]">
            <SplitJumpText segments={PHILOSOPHY_BEAT_2} />
          </p>
          <p
            data-intro-sub
            className="mt-4 font-[family-name:var(--font-fasthand)] text-[2.4rem] leading-tight sm:text-[clamp(2rem,6vw,3.1rem)]"
            style={{ color: accent }}
          >
            People, Places And Hospitality.
          </p>
        </div>

        {/* Stage 1: Two-column narrative and image */}
        <div
          data-groundup-grid
          className="relative z-20 mx-auto grid w-full max-w-6xl items-center gap-6 self-start pt-12 opacity-0 will-change-transform sm:gap-10 sm:pt-14 lg:grid-cols-2 lg:gap-20 lg:self-center lg:pt-0 xl:gap-24 motion-reduce:hidden"
        >
          <div className="max-w-9xl lg:pt-4">
            <h2 className="text-[1.75rem] font-normal leading-[1.15] tracking-tight text-[#111] sm:text-3xl lg:text-[2.55rem]">
              <SplitJumpText segments={[{ text: "A career built from the ground up." }]} />

            </h2>
            <div
              data-grid-copy
              className="mt-4 space-y-3 text-[16px] leading-[1.55] text-[#6f6f6f] will-change-transform sm:mt-6 sm:space-y-5 sm:text-[19px] lg:mt-8 lg:space-y-6 lg:text-[23px] lg:leading-[1.65]"
            >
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

          <figure
            data-grid-figure
            className="mx-auto flex w-full max-w-[260px] flex-col items-end will-change-transform sm:max-w-[380px] lg:mx-0 lg:max-w-[520px] lg:justify-self-end"
          >
            <Image
              src="/images/about-ozen-card.webp"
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
          className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center gap-4 px-6 pb-[18svh] opacity-0 motion-reduce:hidden sm:gap-6 lg:pb-0"
        >
          <Image
            src="/images/new-background-images/03-Hospitality-Service-Bell.webp"
            alt=""
            width={1536}
            height={1024}
            className="pointer-events-none h-auto w-[62%] max-w-[240px] object-contain mix-blend-multiply select-none sm:w-[42%] sm:max-w-[300px] lg:absolute lg:top-6 lg:left-8 lg:w-[26%] lg:max-w-[340px]"
            sizes="(max-width: 640px) 62vw, (max-width: 1024px) 42vw, 340px"
            aria-hidden
          />
          <p className="relative z-10 max-w-[34ch] text-center font-['Times_New_Roman',Times,serif] text-[1.75rem] leading-[1.22] font-medium tracking-tight text-[#1a1a1a] sm:text-[clamp(1.75rem,3vw,2.9rem)] md:max-w-[34ch]">
            <SplitJumpText segments={GROUND_UP_STATEMENT} />
          </p>
          <div
            data-beat-backdrop
            className="pointer-events-none absolute right-0 bottom-0 z-0 w-[90%] max-w-[420px] sm:right-4 sm:bottom-2 sm:w-[54%] sm:max-w-[580px] lg:right-8 lg:bottom-4 lg:w-[42%] lg:max-w-[620px]"
            aria-hidden
          >
            <Image
              src="/images/new-background-images/05-Hotel-Key-and-Luggage-Tag.webp"
              alt=""
              width={1536}
              height={1024}
              className="h-auto w-full object-contain object-right-bottom mix-blend-multiply select-none"
              sizes="(max-width: 640px) 90vw, (max-width: 1024px) 54vw, 620px"
              aria-hidden
            />
          </div>
        </div>

        {/* Stage 3: Next section ("30 YEARS") revealed only once the orange ink covers the screen */}
        <div
          data-thirty-stage
          className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6 py-6 text-center text-white opacity-0 will-change-transform motion-reduce:hidden"
        >
          <div className="mx-auto flex max-w-[760px] flex-col items-center">
            <p className="whitespace-nowrap font-[family-name:var(--font-inter)] text-[clamp(3.75rem,16.5vw,4.35rem)] font-semibold leading-none tracking-tight text-white sm:text-[clamp(3.25rem,8.5vw,118px)]">
              <span className="relative inline-block">
                30
                <sup className="pointer-events-none absolute top-[0.22em] left-full ml-[0.03em] text-[0.4em] font-semibold leading-none">
                  +
                </sup>
              </span>
              <span className="ml-[0.38em]">Years</span>
            </p>

            <p className="mt-3 font-[family-name:var(--font-fasthand)] text-[2.35rem] leading-none text-white/95 sm:text-[clamp(1.75rem,5.2vw,3.15rem)]">
              one defining chapter.
            </p>

            <div
              data-thirty-portrait
              className="mt-7 will-change-transform sm:mt-12"
            >
              <div data-thirty-parallax className="will-change-transform">
                <Image
                  src="/images/about-30-portrait.webp"
                  alt="Souvagya Mohapatra"
                  width={529}
                  height={794}
                  className="mx-auto h-[min(58svh,650px)] w-auto max-w-[90vw] object-contain sm:h-[min(64svh,680px)]"
                  sizes="(max-width: 768px) 90vw, 560px"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stage 4: Letter-jump MAYFAIR narrative triggered strictly after 30+ Years & portrait exit */}
        <div
          data-career-beat
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-6 text-center text-white/95 opacity-0 motion-reduce:hidden"
        >
          <p className="mx-auto max-w-[92vw] text-center font-['Times_New_Roman',Times,serif] text-[1.45rem] leading-[1.4] font-medium sm:text-[clamp(1.05rem,4.4vw,35px)] sm:leading-[1.45]">
            <SplitLines lines={CAREER_LINES} />
          </p>
        </div>

        {/* Stage 5: Letter-jump Atmosphere Hotels & Resorts chapter after MAYFAIR beat clears */}
        <div
          data-atmosphere-beat
          className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center px-6 text-center text-white/95 opacity-0 motion-reduce:hidden"
        >
          <p className="mx-auto max-w-[92vw] text-center font-['Times_New_Roman',Times,serif] text-[1.45rem] leading-[1.4] font-medium sm:text-[clamp(1.05rem,4.4vw,35px)] sm:leading-[1.45]">
            <SplitLines lines={ATMOSPHERE_LINES} />
          </p>
        </div>

        {/* Stage 6: Letter-jump Atmosphere Core headline + meeting image appearing together, then expanding full width */}
        <div
          data-today-beat
          className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6 py-6 text-center text-white opacity-0 motion-reduce:hidden"
        >
          <div
            data-today-col
            className="mx-auto flex w-full max-w-[92vw] flex-col items-center text-center"
          >
            <div data-today-heading className="will-change-transform">
              <p className="text-center font-['Times_New_Roman',Times,serif] text-[clamp(1.35rem,5.2vw,50px)] leading-[1.2] font-bold text-white">
                <SplitLines lines={TODAY_LINES} desktopOnlyBreaks={false} />
              </p>
            </div>
            <div data-today-image className="mt-8 will-change-transform sm:mt-10">
              <div data-today-expand className="origin-center will-change-transform">
                <Image
                  src="/images/about-30-meeting.webp"
                  alt="Souvagya Mohapatra at a meeting"
                  width={615}
                  height={410}
                  className="mx-auto h-auto w-[min(90vw,63svh,615px)]"
                  sizes="100vw"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Stage 7 background crossfade over full-screen meeting photo */}
        <div
          data-countries-bg
          className="pointer-events-none absolute inset-0 z-40 overflow-hidden bg-[#f4f4f4] opacity-0 motion-reduce:hidden"
          aria-hidden
        >
          <CountriesBackdropGlow />
        </div>

        {/* Stage 7: Centered Four Countries text + floating illustrations appearing together */}
        <div
          data-countries-stage
          className="pointer-events-none absolute inset-0 z-50 flex flex-col items-center justify-center px-6 py-10 opacity-0 motion-reduce:hidden lg:px-10"
        >
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center">
            <p className="mx-auto max-w-[50rem] text-center font-['Times_New_Roman',Times,serif] text-[clamp(1.35rem,2.4vw,1.95rem)] font-medium leading-[1.45] text-[#3a3a3a]">
              <SplitJumpText segments={COUNTRIES_STATEMENT} />
            </p>
            <CountriesGrid regions={regions} />
          </div>
        </div>

        {/* Stage 8: Outside the boardroom over smoothly interpolated #ececec backdrop */}
        <div
          data-boardroom-stage
          className="pointer-events-none absolute inset-0 z-50 flex items-start justify-center px-6 pt-8 pb-8 opacity-0 motion-reduce:hidden sm:pt-10 lg:px-10 lg:pt-[13svh] lg:pb-8"
        >
          <div
            data-boardroom-backdrop
            className="pointer-events-none absolute bottom-0 left-0 z-0 w-[85%] max-w-[680px] sm:w-[62%] lg:w-[46%] xl:w-[44%]"
            aria-hidden
          >
            <Image
              src="/images/new-background-images/06-Flowering-Coastal-Garden.webp"
              alt=""
              width={2172}
              height={724}
              className="h-auto w-full object-contain object-left-bottom mix-blend-multiply select-none"
              sizes="(max-width: 1024px) 85vw, 680px"
              aria-hidden
            />
          </div>
          <div className="relative z-10 w-full">
            <BoardroomContent
              signatureTrigger="manual"
              signatureActive={boardroomActive}
              compactForStage
            />
          </div>
        </div>

        {/* Reduced-motion fallback: static combined view */}
        <div className="relative z-10 hidden w-full max-w-6xl items-center gap-14 py-12 lg:grid-cols-2 lg:gap-20 xl:gap-24 motion-reduce:grid">
          <div className="max-w-xl">
            <h2 className="text-[2rem] font-semibold leading-[1.15] tracking-tight text-[#111] sm:text-4xl lg:text-[2.65rem]">
              A career built from the ground up.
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
              src="/images/about-ozen-card.webp"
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

      {children ? <div className="relative z-10">{children}</div> : null}
    </div>
  );
}
