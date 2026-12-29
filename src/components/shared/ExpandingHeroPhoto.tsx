"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

export function ExpandingHeroPhoto({
  src,
  alt,
  stageClassName = "bg-[#ebebeb]",
  frameClassName = "relative h-[min(72svh,640px)] w-[min(95vw,1320px)] origin-center overflow-hidden will-change-transform motion-reduce:h-[min(60svh,520px)]",
  imageClassName = "object-cover object-top",
  topBiasRatio = 0,
  refreshPriority = 1,
  sizes = "100vw",
}: {
  src: string;
  alt: string;
  stageClassName?: string;
  frameClassName?: string;
  imageClassName?: string;
  /** Fraction of excess scaled height pushed downward to preserve top framing on tall portrait photos. */
  topBiasRatio?: number;
  refreshPriority?: number;
  sizes?: string;
}) {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const imageBox = stage.querySelector<HTMLElement>("[data-hero-expand]");
    if (!imageBox) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.set(imageBox, { scale: 1, y: 0 });

      const measureTarget = () => {
        const stageW = stage.offsetWidth;
        const stageH = stage.offsetHeight;
        const imgW = Math.max(1, imageBox.offsetWidth);
        const imgH = Math.max(1, imageBox.offsetHeight);

        let topInStage = 0;
        let el: HTMLElement | null = imageBox;
        while (el && el !== stage) {
          topInStage += el.offsetTop;
          el = el.offsetParent as HTMLElement | null;
        }

        const scale = Math.max(stageW / imgW, stageH / imgH) * 1.02;
        const extraH = Math.max(0, imgH * scale - stageH);
        const y = stageH / 2 - (topInStage + imgH / 2) + extraH * topBiasRatio;
        return { scale, y };
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${window.innerHeight * 1.4}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority,
        },
      });

      tl.to(
        imageBox,
        {
          scale: () => measureTarget().scale,
          y: () => measureTarget().y,
          force3D: true,
          duration: 0.65,
          ease: "sine.inOut",
        },
        0.2,
      ).to({}, { duration: 0.15 }, 0.85);

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, stage);

    return () => ctx.revert();
  }, [refreshPriority, topBiasRatio]);

  return (
    <section
      ref={stageRef}
      className={`relative isolate flex min-h-[100svh] flex-col items-center justify-start overflow-hidden pt-6 lg:h-[100svh] lg:pt-8 motion-reduce:h-auto motion-reduce:min-h-0 motion-reduce:pb-12 ${stageClassName}`}
    >
      <div className="relative z-10 flex w-full flex-1 items-start justify-center px-4 sm:px-6 lg:px-10 motion-reduce:flex-none">
        <div data-hero-expand className={frameClassName}>
          <Image
            src={src}
            alt={alt}
            fill
            priority
            className={imageClassName}
            sizes={sizes}
          />
        </div>
      </div>
    </section>
  );
}
