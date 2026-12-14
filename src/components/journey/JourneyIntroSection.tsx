"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  SplitJumpText,
  type TextSegment,
} from "@/components/home/StoryScrollTrail";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";

gsap.registerPlugin(ScrollTrigger);

const accent = "#cc5500";

const JOURNEY_INTRO_SEGMENTS: TextSegment[] = [
  { text: "Explore the chapters that shaped " },
  { text: "Dr. Souvagya Mohapatra's", accent: true },
  { text: " journey." },
];

export function JourneyIntroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const chars = Array.from(section.querySelectorAll<HTMLElement>("[data-char]"));
    const rises = Array.from(
      section.querySelectorAll<HTMLElement>("[data-intro-rise]"),
    );
    if (chars.length === 0) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.set(chars, { y: 36, opacity: 0 });
      if (rises.length > 0) gsap.set(rises, { y: 20, opacity: 0 });

      let shown = false;

      const showText = () => {
        if (shown) return;
        shown = true;
        const targets = rises.length > 0 ? [...rises, ...chars] : chars;
        gsap.killTweensOf(targets);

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
            { y: 20, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.48,
              stagger: 0.14,
              ease: "power2.out",
              overwrite: true,
            },
          );
        }
      };

      const resetText = () => {
        if (!shown) return;
        shown = false;
        const targets = rises.length > 0 ? [...rises, ...chars] : chars;
        gsap.killTweensOf(targets);
        gsap.set(chars, { y: 36, opacity: 0 });
        if (rises.length > 0) gsap.set(rises, { y: 20, opacity: 0 });
      };

      ScrollTrigger.create({
        trigger: section,
        start: "top 75%",
        end: "bottom top",
        invalidateOnRefresh: true,
        refreshPriority: 0,
        onEnter: showText,
        onEnterBack: showText,
        onRefresh: (self) => {
          if (self.isActive) showText();
        },
      });

      ScrollTrigger.create({
        trigger: section,
        start: "top 92%",
        invalidateOnRefresh: true,
        refreshPriority: 0,
        onLeaveBack: resetText,
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[75svh] w-full flex-col items-center justify-center overflow-hidden bg-[#e5e5e5] bg-cover bg-center bg-no-repeat px-6 py-20 text-center sm:min-h-[85svh] lg:px-10 lg:py-60 motion-reduce:min-h-0"
      style={{
        backgroundImage: "url('/images/background-image/about-bg.png')",
      }}
    >
      <p
        className="pointer-events-none absolute top-8 left-6 font-[family-name:var(--font-fasthand)] text-[clamp(4rem,16vw,7rem)] leading-none text-[#b5b5b5] opacity-30 lg:left-10"
        aria-hidden
      >

      </p>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center">
        <p
          data-intro-rise
          className="text-[14px] font-semibold tracking-[0.2em] uppercase sm:text-[16px]"
          style={{ color: accent }}
        >
          More than three decades in hospitality
        </p>

        <h2 className="mt-6 max-w-[26ch] font-[family-name:var(--font-poppins)] text-[clamp(1.65rem,3.6vw,3.5rem)] font-semibold leading-[1.18] tracking-tight text-[#111]">
          <SplitJumpText segments={JOURNEY_INTRO_SEGMENTS} />
        </h2>

        <p
          data-intro-rise
          className="mt-8 font-[family-name:var(--font-fasthand)] text-[clamp(2rem,4vw,2.6rem)] leading-tight"
          style={{ color: accent }}
        >
          the beginning...
        </p>
      </div>

      {/* Soft blend into the white early-chapters section directly below */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-white to-transparent"
        aria-hidden
      />
    </section>
  );
}
