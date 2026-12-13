"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useEffect, useRef } from "react";
import {
  SplitJumpText,
  type TextSegment,
} from "@/components/home/StoryScrollTrail";

gsap.registerPlugin(ScrollTrigger);

const SWITCH_PROGRESS = 0.4;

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
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const grid = stage.querySelector<HTMLElement>("[data-groundup-grid]");
    const beat = stage.querySelector<HTMLElement>("[data-groundup-beat]");
    const chars = beat
      ? Array.from(beat.querySelectorAll<HTMLElement>("[data-char]"))
      : [];
    if (!grid || !beat || chars.length === 0) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      gsap.set(beat, { opacity: 0 });
      gsap.set(chars, { y: 36, opacity: 0 });

      let beatShown = false;

      const showBeat = () => {
        if (beatShown) return;
        beatShown = true;
        gsap.set(beat, { opacity: 1 });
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

      const hideBeat = () => {
        if (!beatShown) return;
        beatShown = false;
        gsap.killTweensOf([beat, ...chars]);
        gsap.to(beat, {
          opacity: 0,
          duration: 0.2,
          ease: "power2.out",
          onComplete: () => {
            if (!beatShown) gsap.set(chars, { y: 36, opacity: 0 });
          },
        });
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${window.innerHeight * 1.9}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            if (self.progress >= SWITCH_PROGRESS) {
              showBeat();
            } else {
              hideBeat();
            }
          },
        },
      });

      // Scroll away the two-column content smoothly, then hold while the centered beat plays.
      tl.to(grid, { y: -44, opacity: 0, duration: 0.4, ease: "power2.in" }, 0)
        .to({}, { duration: 0.6 }, 0.4);

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, stage);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={stageRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#e5e5e5] bg-cover bg-center bg-no-repeat px-6 py-12 lg:h-[100svh] lg:px-10 lg:py-0"
      style={{
        backgroundImage: "url('/images/background-image/about-bg.png')",
      }}
    >
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#e5e5e5] to-transparent"
        aria-hidden
      />

      {/* Stage 1: Two-column narrative and image */}
      <div
        data-groundup-grid
        className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-6 will-change-transform sm:gap-10 lg:grid-cols-2 lg:gap-20 xl:gap-24 motion-reduce:hidden"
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
  );
}
