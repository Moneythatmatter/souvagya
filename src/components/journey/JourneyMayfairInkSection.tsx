"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  createInkBuffer,
  renderOrangeInkClouds,
} from "@/components/about/orangeInkCanvas";

gsap.registerPlugin(ScrollTrigger);

const INK_END_PROGRESS = 0.42;

export function JourneyMayfairInkSection() {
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
      const copyEls = Array.from(
        stage.querySelectorAll<HTMLElement>("[data-mayfair-copy-item]"),
      );
      const imageEl = stage.querySelector<HTMLElement>("[data-mayfair-image]");

      if (orangeFinish) gsap.set(orangeFinish, { opacity: 0 });
      if (copyEls.length > 0) gsap.set(copyEls, { y: 36, opacity: 0 });
      if (imageEl) gsap.set(imageEl, { y: 44, opacity: 0, scale: 0.95 });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: () => {
          progress = tl.progress();
        },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 2.0)}`,
          pin: true,
          scrub: 0.5,
          anticipatePin: 1,
          refreshPriority: 0,
          invalidateOnRefresh: true,
        },
      });

      // Dummy span to map 0 -> 1 cleanly across the full pinned scroll range
      tl.to({}, { duration: 1 }, 0);

      // Lock in solid #cc5503 finish once cloud ink has swept top-to-bottom
      if (orangeFinish) {
        tl.to(
          orangeFinish,
          { opacity: 1, duration: 0.08, ease: "sine.inOut" },
          0.36,
        );
      }

      // Reveal copy & portrait strictly after background is solid #cc5503
      if (copyEls.length > 0) {
        tl.to(
          copyEls,
          {
            y: 0,
            opacity: 1,
            duration: 0.16,
            stagger: 0.035,
            ease: "power2.out",
          },
          0.46,
        );
      }
      if (imageEl) {
        tl.to(
          imageEl,
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.2,
            ease: "power2.out",
          },
          0.49,
        );
      }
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

      <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <p
            data-mayfair-copy-item
            className="text-[14px] font-semibold tracking-[0.08em] uppercase text-white/85 sm:text-[16px] motion-reduce:opacity-100 motion-reduce:translate-y-0"
          >
            2012 / MAYFAIR HOTELS &amp; RESORTS
          </p>
          <h2
            data-mayfair-copy-item
            className="mt-3 text-[clamp(2rem,4.9vw,84px)] leading-[1.05] font-bold tracking-tight sm:mt-5 motion-reduce:opacity-100 motion-reduce:translate-y-0"
          >
            Twenty-six years. From operations to executive leadership.
          </h2>
          <p
            data-mayfair-copy-item
            className="mt-4 text-[15px] leading-[1.65] text-white/90 sm:mt-6 sm:text-[16px] motion-reduce:opacity-100 motion-reduce:translate-y-0"
          >
            As Executive Director, he entered the final chapter of his long
            association with MAYFAIR—a period during which he had witnessed
            the group&apos;s expansion from one property to twelve.
          </p>
          <p
            data-mayfair-copy-item
            className="mt-5 font-[family-name:var(--font-fasthand)] text-[30px] text-white/95 sm:mt-8 sm:text-[40px] motion-reduce:opacity-100 motion-reduce:translate-y-0"
          >
            one defining chapter
          </p>
        </div>

        <div
          data-mayfair-image
          className="flex justify-center lg:justify-end motion-reduce:opacity-100 motion-reduce:translate-y-0 motion-reduce:scale-100"
        >
          <Image
            src="/images/journey-mayfair-2012.png"
            alt="Souvagya Mohapatra with Mayfair colleagues"
            width={535}
            height={714}
            className="h-auto max-h-[34svh] w-auto max-w-full object-contain sm:max-h-[42svh] lg:max-h-[78svh] lg:w-[min(100%,535px)]"
            sizes="(max-width: 1023px) 85vw, 535px"
          />
        </div>
      </div>
    </section>
  );
}
