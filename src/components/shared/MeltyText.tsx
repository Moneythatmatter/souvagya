"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type MeltyTextProps = {
  text: string | readonly string[];
  as?: "h1" | "h2";
  className?: string;
  lineClassName?: string;
  stagger?: number;
  duration?: number;
  initialScaleX?: number;
  initialScaleY?: number;
};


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
  const lines = typeof text === "string" ? [text] : text;
  const accessibleText = lines.join(" ");

  let globalCharIndex = 0;

  return (
    <Tag ref={headingRef} data-melty-text className={className}>
      <span className="sr-only">{accessibleText}</span>
      <span className="block" aria-hidden="true">
        {lines.map((line, lineIndex) => {
          const words = line.split(" ");
          return (
            <span key={`${line}-${lineIndex}`} className={`block ${lineClassName}`}>
              {words.map((word, wordIndex) => (
                <span key={`${word}-${wordIndex}`}>
                  <span data-melty-word className="inline-block whitespace-nowrap">
                    {Array.from(word).map((char, charIndex) => {
                      const delay = globalCharIndex++ * stagger;

                      if (reducedMotion) {
                        return (
                          <span key={`${char}-${charIndex}`} className="inline-block">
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
                  {wordIndex < words.length - 1 ? " " : null}
                </span>
              ))}
            </span>
          );
        })}
      </span>
    </Tag>
  );
}
