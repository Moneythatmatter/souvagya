"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { Fragment, useRef, type CSSProperties } from "react";

export type MeltySegment =
  | string
  | { text: string; className?: string; style?: CSSProperties };

export type MeltyLine = string | readonly MeltySegment[];

type MeltyTextProps = {
  text: string | readonly MeltyLine[];
  as?: "h1" | "h2";
  className?: string;
  lineClassName?: string;
  stagger?: number;
  duration?: number;
  initialScaleX?: number;
  initialScaleY?: number;
};

function normalizeLine(line: MeltyLine) {
  const parts = typeof line === "string" ? [line] : line;
  return parts.map((part) =>
    typeof part === "string" ? { text: part } : part,
  );
}

export function MeltyText({
  text,
  as = "h2",
  className = "",
  lineClassName = "",
  stagger = 0.024,
  duration = 1.2,
  initialScaleX = 0.88,
  initialScaleY = 1.24,
}: MeltyTextProps) {
  const headingRef = useRef<HTMLHeadingElement>(null);
  const inView = useInView(headingRef, { once: true, amount: 0.15 });
  const reducedMotion = useReducedMotion();

  const Tag = as;
  const lines: readonly MeltyLine[] = typeof text === "string" ? [text] : text;
  const accessibleText = lines
    .map((line) =>
      normalizeLine(line)
        .map((part) => part.text)
        .join(""),
    )
    .join(" ");

  let globalCharIndex = 0;

  return (
    <Tag ref={headingRef} data-melty-text className={className}>
      <span className="sr-only">{accessibleText}</span>
      <span className="block" aria-hidden="true">
        {lines.map((line, lineIndex) => {
          const segments = normalizeLine(line);
          return (
            <span key={lineIndex} className={`block ${lineClassName}`}>
              {segments.map((segment, segIndex) => {
                const tokens = segment.text.split(/(\s+)/);
                return (
                  <span
                    key={segIndex}
                    className={segment.className}
                    style={segment.style}
                  >
                    {tokens.map((token, tokenIndex) => {
                      if (!token) return null;
                      if (/^\s+$/.test(token)) {
                        return (
                          <Fragment key={`${segIndex}-sp-${tokenIndex}`}>
                            {" "}
                          </Fragment>
                        );
                      }

                      return (
                        <span
                          key={`${segIndex}-w-${tokenIndex}`}
                          data-melty-word
                          className="inline-block whitespace-nowrap"
                        >
                          {Array.from(token).map((char, charIndex) => {
                            const delay = globalCharIndex++ * stagger;

                            if (reducedMotion) {
                              return (
                                <span
                                  key={`${char}-${charIndex}`}
                                  className="inline-block"
                                >
                                  {char}
                                </span>
                              );
                            }

                            return (
                              <motion.span
                                key={`${char}-${charIndex}`}
                                className="inline-block origin-[50%_85%] will-change-[transform,opacity,filter]"
                                initial={{
                                  opacity: 0,
                                  y: 10,
                                  scaleY: initialScaleY,
                                  scaleX: initialScaleX,
                                  filter: "blur(0px)",
                                }}
                                animate={
                                  inView
                                    ? {
                                        opacity: 1,
                                        y: 0,
                                        scaleY: 1,
                                        scaleX: 1,
                                        filter: "blur(0px)",
                                      }
                                    : {
                                        opacity: 0,
                                        y: 10,
                                        scaleY: initialScaleY,
                                        scaleX: initialScaleX,
                                        filter: "blur(0px)",
                                      }
                                }
                                transition={{
                                  duration,
                                  delay,
                                  ease: [0.22, 1, 0.36, 1],
                                }}
                              >
                                {char}
                              </motion.span>
                            );
                          })}
                        </span>
                      );
                    })}
                  </span>
                );
              })}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
