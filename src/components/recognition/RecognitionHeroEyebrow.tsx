"use client";

import { motion, useReducedMotion } from "framer-motion";
import { CalligraphySignature } from "@/components/shared/CalligraphySignature";

const accent = "#cc5500";

export function RecognitionHeroEyebrow() {
  const reducedMotion = useReducedMotion();

  return (
    <div className="mb-4 inline-flex flex-col items-center -rotate-[3deg] sm:mb-5">
      <p
        className="pointer-events-none font-[family-name:var(--font-fasthand)] text-[clamp(2.15rem,5.4vw,3.25rem)] leading-none text-[#4a4642]"
        aria-hidden
      >
        <span className="sr-only">recognition</span>
        <CalligraphySignature
          text="recognition"
          color="#4a4642"
          align="center"
          trigger="mount"
          delay={0.1}
        />
      </p>
      <svg
        viewBox="0 0 220 20"
        fill="none"
        className="pointer-events-none -mt-0.5 h-3 w-[155px] overflow-visible sm:h-3.5 sm:w-[195px]"
        aria-hidden
      >
        <motion.path
          d="M4 15C58 5 128 3 216 9"
          stroke={accent}
          strokeWidth="2.6"
          strokeLinecap="round"
          initial={
            reducedMotion
              ? { pathLength: 1, opacity: 0.92 }
              : { pathLength: 0, opacity: 0 }
          }
          animate={{ pathLength: 1, opacity: 0.92 }}
          transition={
            reducedMotion
              ? { duration: 0 }
              : {
                  pathLength: {
                    duration: 0.65,
                    delay: 0.75,
                    ease: [0.22, 1, 0.36, 1],
                  },
                  opacity: { duration: 0.15, delay: 0.7 },
                }
          }
        />
      </svg>
    </div>
  );
}
