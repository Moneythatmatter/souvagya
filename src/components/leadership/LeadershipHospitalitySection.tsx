"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { AboutRegion } from "@/components/about/AboutCountriesSection";
import {
  LEADERSHIP_RING_ITEMS as RING_ITEMS,
  SplitJumpText,
  type TextSegment,
  TrailNode,
} from "@/components/home/StoryScrollTrail";

gsap.registerPlugin(ScrollTrigger);

const accent = "#cc5500";
const BEAT_2_PROGRESS = 0.21;
const BEAT_3_PROGRESS = 0.42;
const BEAT_4_PROGRESS = 0.63;
const BEAT_5_PROGRESS = 0.81;
const RING_RADIUS_RATIO = 0.5;
const FLOAT_PHASES = [0, 0.27, 0.54, 0.81];
const FLOAT_DURATIONS = [2.4, 2.8, 2.6, 3.0];

const GUEST_ARRIVES_SEGMENTS: TextSegment[] = [
  { text: "Great " },
  { text: "hospitality", accent: true },
  { text: " begins long before a guest arrives." },
];

const PLACE_STORY_SEGMENTS: TextSegment[] = [
  {
    text: "It begins with a destination worth discovering, people who understand its character, and the vision to create something meaningful.",
  },
];

const FOUR_COUNTRIES_LINE_1: TextSegment[] = [
  { text: "Four countries.", accent: true },
];
const FOUR_COUNTRIES_LINE_2: TextSegment[] = [{ text: "One evolving vision." }];

const REFLECT_LINE_1: TextSegment[] = [
  { text: "hospitality experiences that reflect", accent: true },
];
const REFLECT_LINE_2: TextSegment[] = [
  { text: "the character of each location.", accent: true },
];

const ODISHA_LINE_1: TextSegment[] = [
  { text: "Odisha", accent: true },
  { text: " deserves" },
];
const ODISHA_LINE_2: TextSegment[] = [{ text: "the world's attention." }];

export function LeadershipCountriesGlow() {
  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden>
      <div className="absolute -top-20 left-[6%] size-64 rounded-full bg-white/80 blur-3xl" />
      <div className="absolute top-[38%] -right-10 size-80 rounded-full bg-white/70 blur-3xl" />
      <div className="absolute bottom-8 left-[18%] size-72 rounded-full bg-white/60 blur-3xl" />
      <div className="absolute right-[22%] bottom-16 size-48 rounded-full bg-white/80 blur-2xl" />
    </div>
  );
}

export function LeadershipCountriesBeatContent({
  regions,
}: {
  regions: AboutRegion[];
}) {
  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col items-center text-center">
      <h2
        data-gsap-reveal
        className="font-[family-name:var(--font-poppins)] text-[clamp(2.3rem,4.2vw,64px)]! leading-[1.08] font-normal tracking-tight text-[#111] lg:whitespace-nowrap"
      >
        <span className="block lg:inline">
          <SplitJumpText segments={FOUR_COUNTRIES_LINE_1} />
        </span>{" "}
        <span className="block lg:inline">
          <SplitJumpText segments={FOUR_COUNTRIES_LINE_2} />
        </span>
      </h2>
      <p
        data-rise
        className="mx-auto mt-5 max-w-[52rem] text-[clamp(1.12rem,1.75vw,22px)]! leading-[1.48] text-[#6a6a6a] sm:mt-6"
      >
        At Atmosphere Core, Dr. Mohapatra leads regional business development and
        expansion, bringing international hospitality brands into new markets.
      </p>
      <ul className="mx-auto mt-6 grid w-full max-w-6xl grid-cols-2 items-end gap-x-6 gap-y-6 sm:mt-10 lg:grid-cols-4 lg:gap-10">
        {regions.map((region) => (
          <li
            key={region.name}
            data-country-card
            className="flex flex-col items-center will-change-transform"
          >
            <div data-country-float className="will-change-transform">
              <Image
                src={region.image}
                alt={region.name}
                width={region.width}
                height={region.height}
                className="h-[115px] w-auto max-w-full object-contain object-bottom sm:h-[155px] lg:h-[195px]"
                sizes="240px"
              />
            </div>
            <p className="mt-2.5 font-[family-name:var(--font-fasthand)] text-[22px] text-[#3a3a3a] sm:mt-3 sm:text-[26px]">
              {region.name}
            </p>
          </li>
        ))}
      </ul>
      {/* <p
        data-rise
        className="mt-6 font-[family-name:var(--font-fasthand)] text-[clamp(1.65rem,3.2vw,40px)] leading-none sm:mt-10"
        style={{ color: accent }}
      >
        explore the four markets
      </p> */}
    </div>
  );
}

export function LeadershipVisionBeatContent() {
  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col items-center text-center">
      <p
        data-rise
        className="mx-auto max-w-[50rem] text-[clamp(1rem,1.4vw,20px)] leading-[1.65] text-[#6a6a6a]"
      >
        His work connects developers, partners,
        <br />
        destinations, and the ambition to create
      </p>
      <h2
        data-gsap-reveal
        className="mx-auto mt-2 font-[family-name:var(--font-poppins)] text-[clamp(1.45rem,3.3vw,48px)] leading-[1.15] font-normal tracking-tight text-balance"
      >
        <span className="inline sm:block">
          <SplitJumpText segments={REFLECT_LINE_1} />
        </span>{" "}
        <span className="inline sm:block">
          <SplitJumpText segments={REFLECT_LINE_2} />
        </span>
      </h2>
    </div>
  );
}

export function LeadershipOdishaBeatContent() {
  return (
    <div className="mx-auto grid w-full max-w-[1220px] items-center gap-6 text-left lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12">
      <div className="relative max-w-[44rem]">
        <h2
          data-gsap-reveal
          className="relative font-[family-name:var(--font-poppins)] text-[clamp(2rem,4.1vw,60px)] leading-[1.06] font-normal tracking-tight text-[#111]"
        >
          <span className="block sm:whitespace-nowrap">
            <SplitJumpText segments={ODISHA_LINE_1} />
          </span>
          <span className="block sm:whitespace-nowrap">
            <SplitJumpText segments={ODISHA_LINE_2} />
          </span>
        </h2>
        <p
          data-rise
          className="mt-4 text-[13px] font-semibold tracking-[0.07em] uppercase sm:mt-5 sm:text-[13.5px] lg:whitespace-nowrap lg:text-[14px]"
          style={{ color: accent }}
        >
          The Oberoi Group · Early luxury hospitality experience
        </p>
        <p
          data-rise
          className="mt-3 max-w-[33rem] text-[15.5px] leading-[1.6] text-[#6a6a6a] sm:mt-4 sm:text-[18px]"
        >
          From the heritage of Konark to the natural beauty of Chilika, Odisha
          offers a distinctive combination of culture, landscape and tourism
          potential.
        </p>
      </div>
      <figure
        data-rise
        className="relative w-full max-w-[546px] justify-self-center lg:justify-self-end"
      >
        <Image
          src="/images/leadership-konark.webp"
          alt="The Konark Sun Temple in Odisha"
          width={693}
          height={604}
          className="block h-auto w-full object-contain"
          sizes="(max-width: 767px) 100vw, 546px"
        />
        <figcaption
          className="mt-1 pr-2 text-right font-[family-name:var(--font-fasthand)] text-[1.75rem] sm:text-[2.25rem] lg:pointer-events-none lg:absolute lg:top-full lg:right-2 lg:mt-2 lg:pr-0 lg:text-[40px]"
          style={{ color: accent }}
        >
          rooted in Odisha...
        </figcaption>
      </figure>
    </div>
  );
}

function createCenterBeat(
  container: HTMLElement | null,
  riseSelector = "[data-rise]",
  riseScale = 1,
) {
  if (!container) return null;

  const chars = Array.from(container.querySelectorAll<HTMLElement>("[data-char]"));
  const rises = Array.from(
    container.querySelectorAll<HTMLElement>(riseSelector),
  );
  if (chars.length === 0 && rises.length === 0) return null;

  let shown = false;

  const resetValues = () => {
    gsap.set(container, { y: 0 });
    gsap.set(chars, { y: 36, opacity: 0 });
    if (rises.length > 0) {
      gsap.set(rises, { y: 28, opacity: 0, scale: riseScale });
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
        { y: 28, opacity: 0, scale: riseScale },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.56,
          stagger: rises.length > 1 ? 0.08 : 0,
          delay: 0.08,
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

export function LeadershipHospitalitySection({
  regions,
}: {
  regions: AboutRegion[];
}) {
  const stageRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      const beat1El = stage.querySelector<HTMLElement>("[data-guest-beat-1]");
      const beat1BgEl = stage.querySelector<HTMLElement>("[data-guest-beat-1-bg]");
      const beat2El = stage.querySelector<HTMLElement>("[data-guest-beat-2]");
      const beat3El = stage.querySelector<HTMLElement>("[data-guest-beat-3]");
      const beat4El = stage.querySelector<HTMLElement>("[data-guest-beat-4]");
      const beat5El = stage.querySelector<HTMLElement>("[data-guest-beat-5]");
      const glowEl = stage.querySelector<HTMLElement>("[data-countries-glow]");
      const ringEls = Array.from(
        stage.querySelectorAll<HTMLElement>("[data-ring]"),
      );
      const countryFloats = beat3El
        ? Array.from(
          beat3El.querySelectorAll<HTMLElement>("[data-country-float]"),
        )
        : [];

      const beat1 = createCenterBeat(beat1El);
      const beat2 = createCenterBeat(beat2El);
      const beat3 = createCenterBeat(
        beat3El,
        "[data-rise], [data-country-card]",
        0.94,
      );
      const beat4 = createCenterBeat(beat4El);
      const beat5 = createCenterBeat(beat5El);
      if (!beat1 || !beat2 || !beat3 || !beat4 || !beat5) return;

      let W = stage.offsetWidth;
      let H = stage.offsetHeight;
      const measure = () => {
        W = stage.offsetWidth;
        H = stage.offsetHeight;
      };

      gsap.set(stage, { backgroundColor: "#ffffff" });
      if (beat1BgEl) gsap.set(beat1BgEl, { opacity: 0, y: 28 });
      if (glowEl) gsap.set(glowEl, { opacity: 0 });
      gsap.set(ringEls, {
        xPercent: -50,
        yPercent: -50,
        scale: 0,
        opacity: 0,
      });

      // Continuous weightless float loop for the 4 country illustrations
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

      const pop = (el: HTMLElement, p: number, x: number, y: number) => {
        const k = Math.sin(Math.PI * p); // 0 -> 1 -> 0
        gsap.set(el, { x, y, scale: k, opacity: Math.min(1, k * 2.5) });
      };

      let beat1Active = false;
      let bgActive = false;

      const setBgActive = (active: boolean, upward = false) => {
        if (active === bgActive) return;
        bgActive = active;
        if (!beat1BgEl) return;
        gsap.killTweensOf(beat1BgEl);
        if (active) {
          gsap.fromTo(
            beat1BgEl,
            { y: 28, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.56,
              ease: "power2.out",
              overwrite: true,
            },
          );
        } else {
          gsap.to(beat1BgEl, {
            opacity: 0,
            y: upward ? -24 : 0,
            duration: 0.22,
            ease: "power2.out",
            onComplete: () => {
              if (!bgActive) gsap.set(beat1BgEl, { y: 28 });
            },
          });
        }
      };

      const setBeat1Active = (active: boolean, upward = false) => {
        if (active === beat1Active) return;
        beat1Active = active;
        if (active) {
          beat1.show();
        } else {
          beat1.hide(upward);
        }
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: () => {
          const p = tl.progress();
          const rect = stage.getBoundingClientRect();

          const inBgWindow =
            p < BEAT_3_PROGRESS && rect.top <= window.innerHeight * 0.75;
          setBgActive(inBgWindow, p >= BEAT_3_PROGRESS);

          const inBeat1Window =
            p < BEAT_2_PROGRESS && rect.top <= window.innerHeight * 0.75;
          if (inBeat1Window) {
            setBeat1Active(true);
          } else {
            setBeat1Active(false, p >= BEAT_2_PROGRESS);
          }

          if (p >= BEAT_2_PROGRESS && p < BEAT_3_PROGRESS) {
            beat2.show();
          } else {
            beat2.hide(p >= BEAT_3_PROGRESS);
          }

          if (p >= BEAT_3_PROGRESS && p < BEAT_4_PROGRESS) {
            beat3.show();
          } else {
            beat3.hide(p >= BEAT_4_PROGRESS);
          }

          if (p >= BEAT_4_PROGRESS && p < BEAT_5_PROGRESS) {
            beat4.show();
          } else {
            beat4.hide(p >= BEAT_5_PROGRESS);
          }

          if (p >= BEAT_5_PROGRESS) {
            beat5.show();
          } else {
            beat5.hide(false);
          }
        },
        scrollTrigger: {
          trigger: stage,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 5.8)}`,
          pin: true,
          scrub: 0.7,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 0,
          onRefresh: measure,
        },
      });

      tl.to({}, { duration: 1 }, 0);

      // Circular image trail across Beats 1 & 2 (0.03 -> 0.40)
      const n = ringEls.length;
      ringEls.forEach((el, i) => {
        const startAngle = -Math.PI / 2 + (i * 2 * Math.PI) / n;
        const radiusJitter = 0.94 + (i % 3) * 0.05;
        const proxy = { p: 0 };
        tl.to(
          proxy,
          {
            p: 1,
            duration: 0.11,
            onUpdate: () => {
              const r = Math.min(W, H) * RING_RADIUS_RATIO * radiusJitter;
              const a = startAngle + proxy.p * 0.55;
              pop(el, proxy.p, Math.cos(a) * r, Math.sin(a) * r);
            },
          },
          0.03 + i * 0.017,
        );
      });

      // White -> #e8e8e8 + glow for Four Countries & Regional Vision
      tl.to(
        stage,
        { backgroundColor: "#e8e8e8", duration: 0.07, ease: "sine.inOut" },
        0.38,
      );
      if (glowEl) {
        tl.to(
          glowEl,
          { opacity: 1, duration: 0.07, ease: "sine.inOut" },
          0.39,
        );
        // Fade glow out and smoothly return #e8e8e8 -> #ffffff as Odisha enters in-place
        tl.to(
          glowEl,
          { opacity: 0, duration: 0.07, ease: "sine.inOut" },
          0.77,
        );
      }
      tl.to(
        stage,
        { backgroundColor: "#ffffff", duration: 0.08, ease: "sine.inOut" },
        0.77,
      );

      ScrollTrigger.create({
        trigger: stage,
        start: "top 75%",
        end: "bottom top",
        invalidateOnRefresh: true,
        refreshPriority: 0,
        onEnter: () => {
          if (tl.progress() < BEAT_3_PROGRESS) setBgActive(true);
          if (tl.progress() < BEAT_2_PROGRESS) setBeat1Active(true);
        },
        onEnterBack: () => {
          if (tl.progress() < BEAT_3_PROGRESS) setBgActive(true);
          if (tl.progress() < BEAT_2_PROGRESS) setBeat1Active(true);
        },
        onLeaveBack: () => {
          setBgActive(false, false);
          setBeat1Active(false, false);
        },
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, stage);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={stageRef}
      className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-white px-6 py-0 text-center lg:h-[100svh] lg:px-10 motion-reduce:block motion-reduce:h-auto motion-reduce:min-h-0 motion-reduce:py-20"
    >
      {/* Subtle white radial highlights visible across Four Countries & Vision beats */}
      <div
        data-countries-glow
        className="pointer-events-none absolute inset-0 z-0 opacity-0 motion-reduce:hidden"
      >
        <LeadershipCountriesGlow />
      </div>

      {/* Beat 1 background artwork (behind circular photo ring) */}
      <div
        data-guest-beat-1-bg
        className="pointer-events-none absolute inset-0 z-[5] overflow-hidden opacity-0 motion-reduce:hidden"
        aria-hidden
      >
        <Image
          src="/images/background-image/leadership/05-Hospitality-Pavilion-and-Catamaran.webp"
          alt=""
          width={2172}
          height={724}
          className="pointer-events-none absolute bottom-0 left-1/2 h-auto w-[160%] max-w-none -translate-x-1/2 object-cover object-bottom mix-blend-multiply select-none [mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)] sm:inset-x-0 sm:bottom-[-12%] sm:left-0 sm:w-full sm:translate-x-0"
          sizes="(max-width: 639px) 160vw, 100vw"
        />
      </div>

      {/* Homepage-style circular orbital photo ring */}
      <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden motion-reduce:hidden">
        {RING_ITEMS.map((item, i) => (
          <TrailNode
            key={`lead-ring-${i}`}
            item={item}
            attr="data-ring"
            desktopBonus={12}
          />
        ))}
      </div>

      {/* Beat 1: Great hospitality headline + script */}
      <div
        data-guest-beat-1
        className="relative z-20 flex w-full max-w-4xl flex-col items-center justify-center px-4 pb-28 sm:pb-40 lg:pb-52 motion-reduce:opacity-100 motion-reduce:pb-0"
      >
        <h2
          data-gsap-reveal
          className="max-w-[22ch] font-[family-name:var(--font-poppins)] text-[clamp(1.4rem,2.9vw,2.75rem)] font-normal leading-[1.2] tracking-tight text-[#111]"
        >
          <SplitJumpText segments={GUEST_ARRIVES_SEGMENTS} />
        </h2>
        <p
          data-rise
          className="mt-6 font-[family-name:var(--font-fasthand)] text-[clamp(1.75rem,3.4vw,2.5rem)] leading-tight"
          style={{ color: accent }}
        >
          every place has a story...
        </p>
      </div>

      {/* Beat 2: In-place transition inside the circular ring */}
      <div
        data-guest-beat-2
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center motion-reduce:static motion-reduce:pointer-events-auto motion-reduce:mt-14"
      >
        <h2
          data-gsap-reveal
          className="max-w-[28ch] font-[family-name:var(--font-poppins)] text-[1.45rem]! font-normal leading-[1.3] tracking-tight text-[#1a1a1a] sm:text-[38px]! sm:leading-[1.25]"
        >
          <SplitJumpText segments={PLACE_STORY_SEGMENTS} />
        </h2>
      </div>

      {/* Beat 3: In-place transition into Four Countries + floating illustrations */}
      <div
        data-guest-beat-3
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 py-8 text-center opacity-0 motion-reduce:hidden lg:px-10"
      >
        <LeadershipCountriesBeatContent regions={regions} />
      </div>

      {/* Beat 4: In-place transition into Regional Vision statement */}
      <div
        data-guest-beat-4
        className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-center px-6 pt-0 pb-[36svh] text-center opacity-0 sm:justify-start sm:pt-[8svh] sm:pb-0 lg:px-10 lg:pt-[9svh] motion-reduce:hidden"
      >
        <Image
          data-rise
          src="/images/background-image/leadership/06-Dining-Room-and-Botanical-Edges.webp"
          alt=""
          width={1752}
          height={897}
          className="pointer-events-none absolute bottom-[14svh] left-1/2 z-0 h-auto w-[138%] max-w-none -translate-x-1/2 object-contain object-bottom mix-blend-multiply select-none [mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)] sm:bottom-[-8%] sm:w-[78%] sm:max-w-[1040px] lg:bottom-[-10%] lg:w-[68%]"
          sizes="(max-width: 639px) 138vw, (max-width: 1023px) 78vw, 1040px"
          aria-hidden
        />
        <div className="relative z-10 w-full">
          <LeadershipVisionBeatContent />
        </div>
      </div>

      {/* Beat 5: In-place transition into Odisha */}
      <div
        data-guest-beat-5
        className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center px-6 pt-8 pb-32 opacity-0 sm:pb-44 lg:items-start lg:px-10 lg:pt-[11svh] lg:pb-0 motion-reduce:hidden"
      >
        <Image
          data-rise
          src="/images/background-image/leadership/07-Odisha-Konark-Wheel-and-Coast.webp"
          alt=""
          width={2172}
          height={724}
          className="pointer-events-none absolute inset-x-0 bottom-0 sm:bottom-[-10%] z-0 h-auto w-full object-contain object-bottom mix-blend-multiply select-none [mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)] [-webkit-mask-image:linear-gradient(to_bottom,transparent_0%,#000_18%)]"
          sizes="100vw"
          aria-hidden
        />
        <div className="relative z-10 w-full">
          <LeadershipOdishaBeatContent />
        </div>
      </div>
    </section>
  );
}
