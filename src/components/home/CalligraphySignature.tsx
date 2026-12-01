"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import {
  EVERY_DETAIL_COUNTS,
  EVERY_GUEST_MATTERS,
  type SignatureLineData,
} from "./storySignaturePaths";

interface CalligraphySignatureProps {
  line: SignatureLineData;
  color: string;
  active: boolean;
  delay?: number;
  stagger?: number;
  strokeDuration?: number;
  strokeWidth?: number;
  className?: string;
}

/**
 * Renders a single line of calligraphy text as SVG glyph paths and animates
 * them stroke-by-stroke with an ink fill reveal, inspired by Framer's
 * CalligraphySignature component.
 */
export function CalligraphySignature({
  line,
  color,
  active,
  delay = 0,
  stagger = 0.06,
  strokeDuration = 0.44,
  strokeWidth = 2.4,
  className = "",
}: CalligraphySignatureProps) {
  const reducedMotion = useReducedMotion();

  return (
    <svg
      viewBox={`0 0 ${line.width} ${line.height}`}
      className={`mx-auto block overflow-visible lg:mx-0 ${className}`}
      style={{
        width: `${(line.width / 100).toFixed(4)}em`,
        height: `${(line.height / 100).toFixed(4)}em`,
      }}
      aria-hidden="true"
    >
      {line.glyphs.map((d, index) => {
        const glyphDelay = delay + index * stagger;

        if (reducedMotion) {
          return (
            <path
              key={index}
              d={d}
              fill={color}
              fillRule="nonzero"
              stroke="none"
            />
          );
        }

        return (
          <motion.path
            key={index}
            d={d}
            fill={color}
            fillRule="nonzero"
            stroke={color}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{
              pathLength: 0,
              strokeOpacity: 0,
              fillOpacity: 0,
            }}
            animate={
              active
                ? {
                  pathLength: 1,
                  strokeOpacity: [0, 1, 1, 0],
                  fillOpacity: 1,
                }
                : {
                  pathLength: 0,
                  strokeOpacity: 0,
                  fillOpacity: 0,
                }
            }
            transition={{
              pathLength: {
                duration: strokeDuration,
                delay: glyphDelay,
                ease: [0.35, 0, 0.25, 1],
              },
              strokeOpacity: {
                duration: strokeDuration + 0.22,
                delay: glyphDelay,
                times: [0, 0.06, 0.72, 1],
                ease: "easeOut",
              },
              fillOpacity: {
                duration: 0.3,
                delay: glyphDelay + strokeDuration * 0.48,
                ease: [0.22, 1, 0.36, 1],
              },
            }}
          />
        );
      })}
    </svg>
  );
}

export function StorySignatureQuote({ accentColor }: { accentColor: string }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.35 });

  return (
    <div
      ref={containerRef}
      className="origin-left -rotate-[6deg] text-center lg:ml-1 lg:text-left"
    >
      <p className="font-[family-name:var(--font-fasthand)] text-[2.2rem] leading-[1.12] text-black sm:text-[2.45rem] lg:text-[2.65rem]">
        <span className="sr-only">{EVERY_GUEST_MATTERS.text}</span>
        <CalligraphySignature
          line={EVERY_GUEST_MATTERS}
          color="#000000"
          active={inView}
          delay={0.1}
        />
      </p>
      <p
        className="font-[family-name:var(--font-fasthand)] text-[2.2rem] leading-[1.12] sm:text-[2.45rem] lg:text-[2.65rem]"
        style={{ color: accentColor }}
      >
        <span className="sr-only">{EVERY_DETAIL_COUNTS.text}</span>
        <CalligraphySignature
          line={EVERY_DETAIL_COUNTS}
          color={accentColor}
          active={inView}
          delay={1.25}
        />
      </p>
    </div>
  );
}
