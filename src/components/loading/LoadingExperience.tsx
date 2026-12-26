"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { BokehBackground } from "./BokehBackground";
import { IntroSplash } from "./IntroSplash";
import { LoadingAudio } from "./LoadingAudio";
import { RevealCanvas } from "./RevealCanvas";
import { SiteChrome } from "./SiteChrome";
import { SketchOverlay } from "./SketchOverlay";

type Phase = "splash" | "boot" | "reveal" | "sketch" | "ready";

export function LoadingExperience() {
  const [showSplash, setShowSplash] = useState(true);
  const [phase, setPhase] = useState<Phase>("splash");

  useEffect(() => {
    if (!showSplash) return;
    const timer = window.setTimeout(() => setShowSplash(false), 3800);
    return () => window.clearTimeout(timer);
  }, [showSplash]);

  useEffect(() => {
    if (phase !== "splash" || showSplash) return;

    setPhase("boot");
    const bootTimer = window.setTimeout(() => setPhase("reveal"), 700);
    return () => window.clearTimeout(bootTimer);
  }, [phase, showSplash]);

  const handleRevealComplete = useCallback(() => {
    setPhase("sketch");
    window.setTimeout(() => setPhase("ready"), 2200);
  }, []);

  const heroActive = phase !== "splash";
  const bgVariant = phase === "sketch" || phase === "ready" ? "paper" : "emerald";
  const lightChrome = phase !== "sketch" && phase !== "ready" && heroActive;
  const showSketch = phase === "sketch" || phase === "ready";
  const showRevealCanvas = phase === "reveal";

  return (
    <div className="relative">
      {phase !== "ready" && <LoadingAudio />}
      <AnimatePresence mode="wait">
        {showSplash && <IntroSplash key="intro-splash" />}
      </AnimatePresence>

      <section className="relative h-dvh min-h-[600px] w-full overflow-hidden">
        <BokehBackground variant={bgVariant} />

        <div className="absolute inset-0 z-10 flex items-center justify-center px-4 pt-12 pb-36">
          <motion.div
            className="relative aspect-[3/4] w-full max-w-[min(52vh,380px)]"
            initial={{ opacity: 0, scale: 0.94, filter: "blur(8px)" }}
            animate={{
              opacity: !heroActive || phase === "boot" ? 0.35 : 1,
              scale: 1,
              filter: !heroActive || phase === "boot" ? "blur(6px)" : "blur(0px)",
            }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src={showSketch ? "/hero-final.webp" : "/hero-necklace.webp"}
              alt="High jewelry necklace"
              fill
              priority
              className="object-contain object-center"
              sizes="(max-width: 768px) 80vw, 380px"
            />
          </motion.div>
        </div>

        <SketchOverlay show={showSketch} />
        <RevealCanvas active={showRevealCanvas} onComplete={handleRevealComplete} />

        {heroActive && <SiteChrome lightText={lightChrome} />}

        <motion.div
          className="pointer-events-none absolute top-[18%] right-[12%] z-20 hidden h-24 w-24 rounded-full border border-neutral-400/25 opacity-30 md:block"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{
            opacity: showSketch ? 0.35 : 0,
            scale: showSketch ? 1 : 0.8,
          }}
          transition={{ duration: 1.5 }}
          aria-hidden
        >
          <span className="absolute inset-2 flex items-center justify-center rounded-full border border-neutral-400/20 p-2 text-center text-[6px] leading-tight tracking-wider text-neutral-500/50">
            Paris · London · New York
          </span>
        </motion.div>
      </section>

      <section className="bg-[#e5e3e0] px-6 py-24 text-neutral-700 md:px-16">
        <div className="mx-auto max-w-2xl space-y-6 text-center">
          <p className="text-[11px] tracking-[0.35em] uppercase text-neutral-500">
            Collection
          </p>
          <h2 className="text-2xl font-light tracking-[0.2em] text-neutral-900 md:text-3xl">
            The art of reveal
          </h2>
          <p className="text-sm leading-relaxed text-neutral-600 md:text-base">
            After the intro loading screen, the sequence continues with emerald
            bokeh, organic cloud reveals, and parchment sketch transitions.
          </p>
        </div>
      </section>
    </div>
  );
}