"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import {
  SplitJumpText,
  type TextSegment,
} from "@/components/home/StoryScrollTrail";

gsap.registerPlugin(ScrollTrigger);

const accent = "#cc5500";
const BEAT_2_PROGRESS = 0.45;

const JOURNEY_INTRO_SEGMENTS: TextSegment[] = [
  { text: "Explore the chapters that shaped " },
  { text: "Dr. Souvagya Mohapatra's", accent: true },
  { text: " journey." },
];

const EARLY_CHAPTERS_SEGMENTS: TextSegment[] = [
  { text: "Where it all " },
  { text: "began.", accent: true },
];

function createInPlaceBeat(container: HTMLElement | null) {
  if (!container) return null;

  const chars = Array.from(container.querySelectorAll<HTMLElement>("[data-char]"));
  const rises = Array.from(container.querySelectorAll<HTMLElement>("[data-rise]"));
  if (chars.length === 0) return null;

  let shown = false;
  gsap.set(container, { opacity: 0, y: 0 });
  gsap.set(chars, { y: 36, opacity: 0 });
  if (rises.length > 0) gsap.set(rises, { y: 20, opacity: 0 });

  const show = () => {
    if (shown) return;
    shown = true;
    const targets = [container, ...rises, ...chars];
    gsap.killTweensOf(targets);
    gsap.set(container, { opacity: 1, y: 0 });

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
        if (!shown) {
          gsap.set(container, { y: 0 });
          gsap.set(chars, { y: 36, opacity: 0 });
          if (rises.length > 0) gsap.set(rises, { y: 20, opacity: 0 });
        }
      },
    });
  };

  return { show, hide };
}

export function JourneyIntroSection() {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 640px)", () => {
      const ctx = gsap.context(() => {
        const beat1El = stage.querySelector<HTMLElement>("[data-beat-1]");
        const beat2El = stage.querySelector<HTMLElement>("[data-beat-2]");
        const whiteFinish = stage.querySelector<HTMLElement>("[data-white-finish]");

        const beat1 = createInPlaceBeat(beat1El);
        const beat2 = createInPlaceBeat(beat2El);
        if (!beat1 || !beat2) return;

        if (whiteFinish) gsap.set(whiteFinish, { opacity: 0 });

        let beat1Active = false;

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          onUpdate: () => {
            const p = tl.progress();
            const rect = stage.getBoundingClientRect();

            const inBeat1Window =
              p < BEAT_2_PROGRESS && rect.top <= window.innerHeight * 0.75;
            if (inBeat1Window) {
              if (!beat1Active) {
                beat1Active = true;
                beat1.show();
              }
            } else if (beat1Active) {
              beat1Active = false;
              beat1.hide(p >= BEAT_2_PROGRESS);
            }

            if (p >= BEAT_2_PROGRESS) {
              beat2.show();
            } else {
              beat2.hide(false);
            }
          },
          scrollTrigger: {
            trigger: stage,
            start: "top top",
            end: () => `+=${Math.round(window.innerHeight * 1.9)}`,
            pin: true,
            scrub: 0.5,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            refreshPriority: 1,
          },
        });

        // Dummy span mapping 0 -> 1 cleanly across the pinned scroll distance
        tl.to({}, { duration: 1 }, 0);

        // Blend from about-bg (#e5e5e5) to white (#ffffff) as Beat 2 enters
        if (whiteFinish) {
          tl.to(
            whiteFinish,
            { opacity: 1, duration: 0.14, ease: "sine.inOut" },
            0.42,
          );
        }

        ScrollTrigger.create({
          trigger: stage,
          start: "top 75%",
          end: "bottom top",
          invalidateOnRefresh: true,
          refreshPriority: 1,
          onEnter: () => {
            if (tl.progress() < BEAT_2_PROGRESS && !beat1Active) {
              beat1Active = true;
              beat1.show();
            }
          },
          onEnterBack: () => {
            if (tl.progress() < BEAT_2_PROGRESS && !beat1Active) {
              beat1Active = true;
              beat1.show();
            }
          },
          onLeaveBack: () => {
            if (beat1Active) {
              beat1Active = false;
              beat1.hide(false);
            }
          },
        });

        requestAnimationFrame(() => ScrollTrigger.refresh());
      }, stage);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={stageRef}
      className="relative block w-full overflow-hidden bg-[linear-gradient(180deg,#fcf9f4_0%,#faf4ec_55%,#f8f0e6_100%)]! bg-cover bg-center bg-no-repeat px-6 pt-10 pb-0 text-center sm:flex sm:min-h-[100svh] sm:items-center sm:justify-center sm:py-0 lg:h-[100svh] lg:px-10 motion-reduce:block motion-reduce:h-auto motion-reduce:min-h-0 motion-reduce:py-20"
    >
      <div className="relative flex min-h-[78svh] flex-col items-center justify-start sm:contents">
        <Image
          src="/images/background-image/journey/02-Journey-Hospitality-Resort-Panorama.webp"
          alt=""
          width={2172}
          height={724}
          className="pointer-events-none absolute top-[67%] left-1/2 z-[1] h-auto w-[180%] max-w-none -translate-x-1/2 -translate-y-1/2 object-cover object-bottom mix-blend-multiply select-none [mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)] sm:top-auto sm:bottom-[-2%] sm:max-h-[60svh] sm:w-full sm:translate-y-0 sm:object-contain sm:object-bottom lg:bottom-[-3%] lg:max-h-[59svh]"
          sizes="(max-width: 640px) 180vw, 100vw"
          aria-hidden
        />

        {/* Beat 1: Journey intro */}
        <div
          data-beat-1
          className="relative z-10 flex w-full max-w-5xl flex-col items-center justify-center self-start px-2 pt-[6svh] sm:pt-[7svh] lg:pt-[6svh] xl:pt-[7svh] motion-reduce:opacity-100 motion-reduce:pb-12"
        >
          <p
            data-rise
            className="text-[14px] font-semibold tracking-[0.2em] uppercase sm:text-[16px]"
            style={{ color: accent }}
          >
            More than three decades in hospitality
          </p>

          <h2
            data-gsap-reveal
            className="mt-6 max-w-[27ch] font-[family-name:var(--font-poppins)] text-[clamp(1.65rem,3.6vw,3.5rem)] font-normal leading-[1.18] tracking-tight text-[#111] sm:mt-4"
          >
            <SplitJumpText segments={JOURNEY_INTRO_SEGMENTS} />
          </h2>

          <p
            data-rise
            className="mt-8 font-[family-name:var(--font-fasthand)] text-[clamp(2rem,4vw,2.6rem)] leading-tight sm:mt-5"
            style={{ color: accent }}
          >
            the beginning...
          </p>
        </div>
      </div>

      {/* Crossfade to warm ivory (#fcf9f4) for Beat 2 so unpinning flows seamlessly into the timeline */}
      <div
        data-white-finish
        className="pointer-events-none absolute inset-0 z-[2] hidden bg-[#fcf9f4] opacity-0 sm:block motion-reduce:hidden"
        aria-hidden
      />

      {/* Beat 2: Stacked scrollable on mobile, in-place pinned transition on sm+ */}
      <div
        data-beat-2
        className="relative z-10 -mx-6 flex flex-col items-center justify-start gap-4 bg-[#fcf9f4] px-6 pt-12 pb-6 text-center sm:pointer-events-none sm:absolute sm:inset-0 sm:mx-0 sm:justify-center sm:gap-0 sm:bg-transparent sm:px-6 sm:pt-0 sm:pb-40 lg:pb-48 motion-reduce:relative motion-reduce:pointer-events-auto motion-reduce:mt-16 motion-reduce:bg-[#fcf9f4] motion-reduce:pt-12 motion-reduce:pb-16 sm:motion-reduce:pb-44 lg:motion-reduce:pb-64"
      >
        <Image
          data-rise
          src="/images/background-image/journey/03-Early-Chapters-Service-Bell-and-Key.webp"
          alt=""
          width={1536}
          height={1024}
          className="pointer-events-none relative z-0 h-auto w-[72%] max-w-[270px] object-contain mix-blend-multiply select-none sm:absolute sm:bottom-6 sm:left-6 sm:w-[250px] sm:max-w-none lg:bottom-36 lg:left-8 lg:w-[clamp(280px,30vw,460px)]"
          sizes="(max-width: 640px) 72vw, (max-width: 1024px) 250px, 30vw"
          aria-hidden
        />

        <div id="early-chapters-heading" className="relative z-10">
          <p
            data-rise
            className="font-[family-name:var(--font-fasthand)] text-[2.5rem] leading-tight sm:text-[clamp(2rem,4vw,2.6rem)]"
            style={{ color: accent }}
          >
            the early chapters
          </p>

          <h2
            data-gsap-reveal
            className="mt-2 font-[family-name:var(--font-poppins)] text-[3.35rem]! font-normal leading-[1.04] tracking-tight text-[#111] sm:text-[clamp(2rem,4.75vw,4.25rem)]"
          >
            <SplitJumpText segments={EARLY_CHAPTERS_SEGMENTS} />
          </h2>
        </div>

        <Image
          data-rise
          src="/images/background-image/journey/04-Early-Chapters-Garden-Veranda.webp"
          alt=""
          width={1536}
          height={1024}
          className="pointer-events-none absolute right-0 bottom-0 z-0 hidden h-auto w-[92%] max-w-[360px] object-contain mix-blend-multiply select-none sm:bottom-4 sm:block sm:w-[320px] sm:max-w-none lg:bottom-30 lg:w-[clamp(380px,42vw,640px)]"
          sizes="(max-width: 640px) 92vw, (max-width: 1024px) 320px, 42vw"
          aria-hidden
        />
      </div>
    </section>
  );
}
