"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import {
  FASTHAND_GLYPHS,
  FASTHAND_METRICS,
  SIGNATURE_LINES,
  type SignatureText,
} from "./signaturePaths";

export type CalligraphySignatureProps = {
  text: SignatureText;
  color?: string;
  active?: boolean;
  trigger?: "inView" | "mount" | "manual";
  delay?: number;
  stagger?: number;
  strokeDuration?: number;
  strokeWidth?: number;
  lineHeight?: number;
  align?: "left" | "center" | "right";
  className?: string;
};

const alignClassMap = {
  left: "",
  center: "mx-auto",
  right: "ml-auto",
} as const;


export function CalligraphySignature({
  text,
  color = "currentColor",
  active,
  trigger = "inView",
  delay = 0,
  stagger = 0.06,
  strokeDuration = 0.44,
  strokeWidth = 2.4,
  lineHeight = 1,
  align = "left",
  className = "",
}: CalligraphySignatureProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const inView = useInView(svgRef, { once: true, amount: 0.25 });
  const reducedMotion = useReducedMotion();

  const line = SIGNATURE_LINES[text];
  const lineHeightUnits = lineHeight * 100;
  const contentHeight = FASTHAND_METRICS.ascent + FASTHAND_METRICS.descent;
  const baselineY =
    (lineHeightUnits - contentHeight) / 2 + FASTHAND_METRICS.ascent;
  const viewBox = `0 ${(-baselineY).toFixed(2)} ${line.width} ${lineHeightUnits.toFixed(2)}`;

  const isActive =
    trigger === "manual"
      ? Boolean(active)
      : trigger === "mount"
        ? true
        : inView;

  return (
    <svg
      ref={svgRef}
      viewBox={viewBox}
      className={`block overflow-visible ${alignClassMap[align]} ${className}`}
      style={{
        width: `${(line.width / 100).toFixed(4)}em`,
        height: `${lineHeight.toFixed(4)}em`,
      }}
      aria-hidden="true"
    >
      {line.glyphs.map((glyph, index) => {
        const d = FASTHAND_GLYPHS[glyph.id];
        if (!d) return null;
        const transform =
          glyph.x !== 0 || glyph.y !== 0
            ? `translate(${glyph.x} ${glyph.y})`
            : undefined;
        const glyphDelay = delay + index * stagger;

        if (reducedMotion) {
          return (
            <path
              key={`${text}-${index}`}
              d={d}
              transform={transform}
              fill={color}
              fillRule="nonzero"
              stroke="none"
            />
          );
        }

        return (
          <motion.path
            key={`${text}-${index}`}
            d={d}
            transform={transform}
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
              isActive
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

export function CalligraphySequence({
  lines,
  lineHeight = 1.05,
  className = "",
  lineClassName = "",
  align = "left",
}: {
  lines: readonly {
    text: SignatureText;
    color?: string;
    delay?: number;
    className?: string;
  }[];
  lineHeight?: number;
  className?: string;
  lineClassName?: string;
  align?: "left" | "center" | "right";
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.3 });

  return (
    <div ref={containerRef} className={className}>
      {lines.map((line, index) => (
        <p
          key={line.text}
          className={`${lineClassName} ${line.className ?? ""}`}
          style={line.color ? { color: line.color } : undefined}
        >
          <span className="sr-only">{line.text}</span>
          <CalligraphySignature
            text={line.text}
            color={line.color ?? "currentColor"}
            trigger="manual"
            active={inView}
            lineHeight={lineHeight}
            align={align}
            delay={line.delay ?? index * 1.15}
          />
        </p>
      ))}
    </div>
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
        <span className="sr-only">Every guest matters</span>
        <CalligraphySignature
          text="Every guest matters"
          color="#000000"
          trigger="manual"
          active={inView}
          lineHeight={1.12}
          delay={0.1}
          className="mx-auto lg:mx-0"
        />
      </p>
      <p
        className="font-[family-name:var(--font-fasthand)] text-[2.2rem] leading-[1.12] sm:text-[2.45rem] lg:text-[2.65rem]"
        style={{ color: accentColor }}
      >
        <span className="sr-only">Every detail counts</span>
        <CalligraphySignature
          text="Every detail counts"
          color={accentColor}
          trigger="manual"
          active={inView}
          lineHeight={1.12}
          delay={1.25}
          className="mx-auto lg:mx-0"
        />
      </p>
    </div>
  );
}
