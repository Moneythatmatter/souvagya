"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  createInkBuffer,
  renderOrangeInkClouds,
} from "@/components/about/orangeInkCanvas";
import {
  SplitJumpText,
  type TextSegment,
} from "@/components/home/StoryScrollTrail";

gsap.registerPlugin(ScrollTrigger);

const accent = "#cc5500";

const FOCUS_AREAS = [
  {
    num: "01",
    title: "Industry Representation",
    body: "Engagement with professional hospitality bodies, including FHRAI and HRAEI.",
  },
  {
    num: "02",
    title: "Tourism Development",
    body: "Advocacy for destination promotion, investment and long-term tourism opportunity.",
  },
  {
    num: "03",
    title: "Hospitality Education",
    body: "Professional involvement with institutions and initiatives supporting future hospitality talent.",
    emphasized: true,
  },
  {
    num: "04",
    title: "Collaboration Partnerships",
    body: "Connecting business development with new hotels, resorts and destinations.",
  },
] as const;

const STORY_POLAROIDS = [
  {
    src: "/images/leadership-polaroid-dinner.webp",
    alt: "Dinner with colleagues at a resort",
    width: 542,
    height: 537,
  },
  {
    src: "/images/leadership-polaroid-zen.webp",
    alt: "Team beside the ZEN sign at a resort",
    width: 572,
    height: 490,
  },
  {
    src: "/images/leadership-polaroid-garden.webp",
    alt: "Dr. Mohapatra in a resort garden",
    width: 571,
    height: 550,
  },
] as const;

const CURSOR_TRAIL_IMAGES = [
  { src: "/images/trailing-images/1F2A9324.webp", width: 6000, height: 4000 },
  { src: "/images/trailing-images/IMG-20191003-WA0278.webp", width: 1280, height: 960 },
  { src: "/images/trailing-images/20260123_145158.webp", width: 3000, height: 4000 },
  { src: "/images/trailing-images/IMG-20191015-WA0175.webp", width: 1280, height: 854 },
  { src: "/images/trailing-images/IMG-20191014-WA0380.webp", width: 1280, height: 959 },
  { src: "/images/trailing-images/IMG-20191015-WA0179.webp", width: 1280, height: 854 },
  { src: "/images/trailing-images/IMG-20191015-WA0182.webp", width: 1280, height: 854 },
  { src: "/images/trailing-images/IMG-20191015-WA0195.webp", width: 1280, height: 854 },
  { src: "/images/trailing-images/IMG-20191017-WA0235.webp", width: 1280, height: 854 },
  { src: "/images/trailing-images/IMG-20210822-WA0252.webp", width: 1024, height: 768 },
] as const;

const IMPACT_LINE_1: TextSegment[] = [{ text: "A stronger industry creates" }];
const IMPACT_LINE_2: TextSegment[] = [
  { text: "opportunities far beyond hotels." },
];
const COLLECTIVE_SEGMENTS: TextSegment[] = [
  { text: "The future of hospitality is a collective effort." },
];

const INK_END_PROGRESS = 0.11;
const BEAT_1_ENTER_PROGRESS = 0.1;
const BEAT_1_EXIT_PROGRESS = 0.48;
const BEAT_2_ENTER_PROGRESS = 0.49;
const BEAT_2_EXIT_PROGRESS = 0.87;
const BEAT_3_ENTER_PROGRESS = 0.87;
const FLOAT_PHASES = [0, 0.34, 0.68];
const FLOAT_DURATIONS = [2.5, 2.85, 2.65];

function createImpactBeat(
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
      gsap.set(rises, { y: 40, opacity: 0, scale: riseScale });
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
        { y: 40, opacity: 0, scale: riseScale },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.62,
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

export function LeadershipImpactInkSection() {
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
      const beat1El = stage.querySelector<HTMLElement>("[data-impact-beat-1]");
      const beat2El = stage.querySelector<HTMLElement>("[data-impact-beat-2]");
      const beat3El = stage.querySelector<HTMLElement>("[data-impact-beat-3]");
      const trailCards = beat3El
        ? Array.from(beat3El.querySelectorAll<HTMLElement>("[data-cursor-card]"))
        : [];
      const polaroidFloats = beat1El
        ? Array.from(
          beat1El.querySelectorAll<HTMLElement>("[data-polaroid-float]"),
        )
        : [];
      const juryHeading = beat2El?.querySelector<HTMLElement>(
        "[data-jury-heading]",
      ) ?? null;
      const juryExpand = beat2El?.querySelector<HTMLElement>(
        "[data-jury-expand]",
      ) ?? null;
      const juryCaption = beat2El?.querySelector<HTMLElement>(
        "[data-jury-caption]",
      ) ?? null;
      const whiteEnd = stage.querySelector<HTMLElement>("[data-white-end]");

      if (orangeFinish) gsap.set(orangeFinish, { opacity: 0 });
      if (juryHeading) gsap.set(juryHeading, { y: 0, opacity: 1 });
      if (juryCaption) gsap.set(juryCaption, { opacity: 1 });
      if (juryExpand) gsap.set(juryExpand, { y: 0, scale: 1 });
      if (whiteEnd) gsap.set(whiteEnd, { opacity: 0 });

      // Continuous floating + subtle alternating tilt on the three polaroid cards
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

      const beat1 = createImpactBeat(beat1El, "[data-polaroid-card]", 0.94);
      const beat2 = createImpactBeat(
        beat2El,
        "[data-impact-rise], [data-jury-image]",
      );
      const beat3 = createImpactBeat(beat3El, "[data-focus-rise]");
      if (!beat1 || !beat2 || !beat3) return;

      let beat3Active = false;
      let lastX: number | null = null;
      let lastY: number | null = null;
      let trailCursor = 0;
      let trailZ = 10;

      if (trailCards.length > 0) {
        gsap.set(trailCards, {
          xPercent: -50,
          yPercent: -50,
          scale: 0.45,
          opacity: 0,
        });
      }

      const handlePointerMove = (e: PointerEvent) => {
        if (!beat3Active || e.pointerType === "touch" || trailCards.length === 0) {
          return;
        }
        const rect = stage.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        if (lastX === null || lastY === null) {
          lastX = x;
          lastY = y;
          return;
        }

        const dx = x - lastX;
        const dy = y - lastY;
        if (Math.hypot(dx, dy) < 78) return;

        const vx = Math.max(-85, Math.min(85, dx));
        const vy = Math.max(-85, Math.min(85, dy));
        lastX = x;
        lastY = y;

        const card = trailCards[trailCursor % trailCards.length];
        trailCursor += 1;
        trailZ += 1;
        const tilt =
          (trailCursor % 2 === 0 ? 1 : -1) * (4 + (trailCursor % 4) * 2.5);

        gsap.killTweensOf(card);
        card.style.zIndex = String(trailZ);

        gsap
          .timeline()
          .fromTo(
            card,
            {
              x,
              y,
              xPercent: -50,
              yPercent: -50,
              scale: 0.45,
              rotation: tilt * 0.6,
              opacity: 0,
            },
            {
              x: x + vx * 0.35,
              y: y + vy * 0.35,
              scale: 1,
              rotation: tilt,
              opacity: 1,
              duration: 0.22,
              ease: "power3.out",
            },
          )
          .to(
            card,
            {
              x: x + vx * 0.65,
              y: y + vy * 0.65 + 24,
              scale: 0.6,
              opacity: 0,
              duration: 0.52,
              ease: "power2.in",
            },
            "+=0.14",
          );
      };

      const handlePointerLeave = () => {
        lastX = null;
        lastY = null;
      };

      stage.addEventListener("pointermove", handlePointerMove);
      stage.addEventListener("pointerleave", handlePointerLeave);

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

          if (p >= BEAT_3_ENTER_PROGRESS) {
            beat3Active = true;
            beat3.show();
          } else {
            if (beat3Active && trailCards.length > 0) {
              lastX = null;
              lastY = null;
              gsap.killTweensOf(trailCards);
              gsap.to(trailCards, {
                opacity: 0,
                scale: 0.6,
                duration: 0.2,
                ease: "power2.out",
              });
            }
            beat3Active = false;
            beat3.hide(false);
          }
        },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 5.0)}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          refreshPriority: -1,
          invalidateOnRefresh: true,
        },
      });

      // Pin the Odisha continuation section in place while orange ink sweeps over the full screen
      const odishaContinuation = document.getElementById(
        "leadership-odisha-continuation",
      );
      if (odishaContinuation) {
        ScrollTrigger.create({
          trigger: odishaContinuation,
          start: "bottom bottom",
          end: () => `+=${Math.round(window.innerHeight * 0.95)}`,
          pin: true,
          pinSpacing: false,
          anticipatePin: 1,
          refreshPriority: -1,
          invalidateOnRefresh: true,
        });
      }

      tl.to({}, { duration: 1 }, 0);

      // Lock in solid #cc5503 bokeh background finish once ink cloud sweep covers viewport
      if (orangeFinish) {
        tl.to(
          orangeFinish,
          { opacity: 1, duration: 0.04, ease: "sine.inOut" },
          0.08,
        );
      }

      // Beat 2 expansion: lift heading + caption cleanly while Jury photo scales edge-to-edge
      if (juryHeading) {
        tl.to(
          juryHeading,
          { y: -56, opacity: 0, duration: 0.055, ease: "power2.inOut" },
          0.66,
        );
      }
      if (juryCaption) {
        tl.to(
          juryCaption,
          { opacity: 0, duration: 0.04, ease: "power2.inOut" },
          0.66,
        );
      }
      if (juryExpand && beat2El) {
        const measureJuryTarget = () => {
          const beatW = beat2El.offsetWidth;
          const beatH = beat2El.offsetHeight;
          const imgW = Math.max(1, juryExpand.offsetWidth);
          const imgH = Math.max(1, juryExpand.offsetHeight);

          let topWithinBeat = 0;
          let el: HTMLElement | null = juryExpand;
          while (el && el !== beat2El) {
            topWithinBeat += el.offsetTop;
            el = el.offsetParent as HTMLElement | null;
          }

          const scale = Math.max(beatW / imgW, beatH / imgH) * 1.02;
          const scaledH = imgH * scale;
          const extraH = Math.max(0, scaledH - beatH);
          const imgCenterY = topWithinBeat + imgH / 2;
          const y = beatH / 2 - imgCenterY + extraH * 0.25;
          return { scale, y };
        };

        tl.to(
          juryExpand,
          {
            scale: () => measureJuryTarget().scale,
            y: () => measureJuryTarget().y,
            force3D: true,
            duration: 0.11,
            ease: "sine.inOut",
          },
          0.66,
        );
      }

      // Crossfade scaled photo straight into white Beat 3 (Beyond hotel doors) with zero empty pause
      if (whiteEnd) {
        tl.to(
          whiteEnd,
          { opacity: 1, duration: 0.07, ease: "sine.inOut" },
          0.79,
        );
      }

      requestAnimationFrame(() => ScrollTrigger.refresh());

      return () => {
        stage.removeEventListener("pointermove", handlePointerMove);
        stage.removeEventListener("pointerleave", handlePointerLeave);
      };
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
      className="relative z-30 -mt-[100svh] flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-transparent px-6 py-0 text-center text-white lg:h-[100svh] lg:px-10 motion-reduce:mt-0 motion-reduce:block motion-reduce:h-auto motion-reduce:bg-[#cc5503] motion-reduce:bg-[url('/images/background-image/about-orange-bg-mobile.webp')] motion-reduce:sm:bg-[url('/images/background-image/about-orange-bg.webp')] motion-reduce:bg-cover motion-reduce:bg-center motion-reduce:bg-no-repeat motion-reduce:py-20"
    >
      {/* Hardware-blurred 2D fractal orange cloud ink canvas */}
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 h-full w-full scale-[1.06] blur-[10px] motion-reduce:hidden"
        aria-hidden
      />

      {/* Orange bokeh background finish locked in once ink fills viewport */}
      <div
        data-orange-finish
        className="pointer-events-none absolute inset-0 bg-[#cc5503] bg-[url('/images/background-image/about-orange-bg-mobile.webp')] bg-cover bg-center bg-no-repeat opacity-0 sm:bg-[url('/images/background-image/about-orange-bg.webp')] motion-reduce:hidden"
        aria-hidden
      />

      {/* Beat 1: Stronger industry headline + three floating polaroids */}
      <div
        data-impact-beat-1
        className="relative z-20 mx-auto flex w-full max-w-6xl flex-col items-center justify-center py-8 motion-reduce:opacity-100"
      >
        <h2
          data-gsap-reveal
          className="mx-auto max-w-4xl font-[family-name:var(--font-poppins)] text-[clamp(1.45rem,3.3vw,52px)] leading-[1.08] font-normal tracking-tight text-white"
        >
          <span className="block">
            <SplitJumpText segments={IMPACT_LINE_1} />
          </span>
          <span className="block">
            <SplitJumpText segments={IMPACT_LINE_2} />
          </span>
        </h2>

        <div className="relative z-10 mt-8 flex items-center justify-center sm:mt-12">
          {STORY_POLAROIDS.map((item, index) => (
            <div
              key={item.src}
              data-polaroid-card
              className={`relative will-change-transform ${index === 1 ? "z-20 -ml-[12vw] sm:-ml-24 lg:-ml-36" : ""
                } ${index === 2 ? "-ml-[12vw] sm:-ml-24 lg:-ml-36" : ""}`}
            >
              <div data-polaroid-float className="will-change-transform">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  className="h-auto max-h-[28svh] w-[38vw] object-contain sm:max-h-[34svh] sm:w-[32vw] lg:max-h-[40svh] lg:w-[min(32vw,440px)]"
                  sizes="(max-width: 1023px) 42vw, 440px"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Beat 2: Collective effort headline + photo scaling edge-to-edge */}
      <div
        data-impact-beat-2
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 py-6 text-center opacity-0 motion-reduce:static motion-reduce:mt-20 motion-reduce:opacity-100 lg:px-10"
      >
        <div
          data-jury-heading
          className="mx-auto flex w-full max-w-4xl flex-col items-center will-change-transform"
        >
          <p
            data-impact-rise
            className="font-[family-name:var(--font-fasthand)] text-[clamp(1.75rem,3.2vw,40px)] leading-none text-white"
          >
            beyond the business
          </p>
          <h2
            data-gsap-reveal
            className="mx-auto mt-3 max-w-2xl font-[family-name:var(--font-poppins)] text-[clamp(1.5rem,3.6vw,56px)] leading-[1.05] font-normal tracking-tight text-white sm:mt-5"
          >
            <SplitJumpText segments={COLLECTIVE_SEGMENTS} />
          </h2>
        </div>

        <div data-jury-image className="mt-6 will-change-transform sm:mt-8">
          <div
            data-jury-expand
            className="relative mx-auto origin-center will-change-transform"
          >
            <Image
              src="/images/leadership-jury.webp"
              alt="Hotelier India Awards 2024 Grand Jury Meet"
              width={844}
              height={563}
              className="mx-auto h-auto w-[min(88vw,60svh,760px)]"
              sizes="100vw"
            />
            <p
              data-jury-caption
              className="pointer-events-none absolute bottom-[7%] -left-[2%] font-[family-name:var(--font-fasthand)] text-[clamp(1.35rem,3vw,40px)] leading-none text-white"
            >
              beyond the business
            </p>
          </div>
        </div>
      </div>

      {/* Smooth white wash over full-screen Jury photo */}
      <div
        data-white-end
        className="pointer-events-none absolute inset-0 z-30 bg-white opacity-0 motion-reduce:hidden"
        aria-hidden
      />

      {/* Beat 3: In-place transition into Beyond Hotel Doors */}
      <div
        data-impact-beat-3
        className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center px-6 pt-8 pb-24 text-left text-[#222] opacity-0 sm:pb-32 lg:px-10 lg:pb-40 motion-reduce:relative motion-reduce:mt-20 motion-reduce:bg-white motion-reduce:pt-12 motion-reduce:pb-36 motion-reduce:opacity-100 lg:motion-reduce:pb-48"
      >
        <Image
          data-focus-rise
          src="/images/background-image/leadership/09-Sunset-Pier.webp"
          alt=""
          width={2172}
          height={724}
          className="pointer-events-none absolute inset-x-0 bottom-0 sm:bottom-[-14%] z-0 h-auto w-full object-cover object-bottom mix-blend-multiply select-none [mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)]"
          sizes="100vw"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute inset-0 z-20 overflow-hidden motion-reduce:hidden"
          aria-hidden
        >
          {CURSOR_TRAIL_IMAGES.map((item, index) => (
            <div
              key={`${item.src}-${index}`}
              data-cursor-card
              className="pointer-events-none absolute top-0 left-0 w-[clamp(115px,13vw,180px)] opacity-0 will-change-transform"
            >
              <Image
                src={item.src}
                alt=""
                width={item.width}
                height={item.height}
                className="aspect-[4/3] h-auto w-full rounded-[2px] object-cover shadow-[0_14px_34px_rgba(0,0,0,0.16)] select-none"
                sizes="180px"
                draggable={false}
              />
            </div>
          ))}
        </div>
        <div className="relative z-10 mx-auto w-full max-w-6xl">
          <p
            data-focus-rise
            className="text-right font-[family-name:var(--font-fasthand)] text-[clamp(1.65rem,3.2vw,40px)] leading-none"
            style={{ color: accent }}
          >
            looking beyond the hotel doors
          </p>
          <ul className="mt-6 border-t border-[#e4e4e4] sm:mt-10">
            {FOCUS_AREAS.map((item) => (
              <li
                key={item.num}
                data-focus-rise
                className={`grid gap-2 border-b border-[#e4e4e4] px-2 py-4 sm:grid-cols-[4.5rem_minmax(0,1fr)_minmax(0,22rem)] sm:items-center sm:gap-6 sm:px-4 sm:py-5 lg:px-2 lg:py-6 ${"emphasized" in item && item.emphasized
                  ? "bg-[#f3f3f3]"
                  : "bg-transparent"
                  }`}
              >
                <p
                  className="text-[13px] leading-none font-extrabold sm:text-[14px]"
                  style={{ color: accent }}
                >
                  {item.num}/
                </p>
                <h3
                  data-gsap-reveal
                  className="text-[clamp(1.2rem,2.1vw,30px)] leading-tight font-normal tracking-tight text-[#111]"
                >
                  {item.title}
                </h3>
                <p className="text-[14px] leading-[1.5] text-[#6a6a6a] sm:text-[16px]">
                  {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
