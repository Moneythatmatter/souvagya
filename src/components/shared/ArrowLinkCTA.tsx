"use client";

import { useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type ArrowLinkCTAProps = {
  href: string;
  label: string;
  className?: string;
  onClick?: () => void;
};

const EXIT_EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
const ENTER_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function ArrowGlyph() {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-[11px]"
    >
      <path d="M2.5 9.5L9.5 2.5" />
      <path d="M4 2.5H9.5V8" />
    </svg>
  );
}


export function ArrowLinkCTA({
  href,
  label,
  className = "",
  onClick,
}: ArrowLinkCTAProps) {
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(false);

  const lineOutRef = useRef<HTMLSpanElement>(null);
  const lineInRef = useRef<HTMLSpanElement>(null);
  const arrowOutRef = useRef<HTMLSpanElement>(null);
  const arrowInRef = useRef<HTMLSpanElement>(null);
  const animsRef = useRef<Animation[]>([]);

  useEffect(() => {
    return () => {
      animsRef.current.forEach((anim) => anim.cancel());
    };
  }, []);

  const handleEnter = useCallback(() => {
    setActive(true);
    if (reducedMotion) return;

    animsRef.current.forEach((anim) => anim.cancel());
    animsRef.current = [];

    const lineOut = lineOutRef.current;
    const lineIn = lineInRef.current;
    const arrowOut = arrowOutRef.current;
    const arrowIn = arrowInRef.current;
    if (!lineOut || !lineIn || !arrowOut || !arrowIn) return;

    animsRef.current = [
      lineOut.animate(
        [
          { transform: "translate3d(0%, 0, 0)" },
          { transform: "translate3d(105%, 0, 0)" },
        ],
        { duration: 360, easing: EXIT_EASE, fill: "forwards" },
      ),
      lineIn.animate(
        [
          { transform: "translate3d(-105%, 0, 0)" },
          { transform: "translate3d(0%, 0, 0)" },
        ],
        { duration: 420, delay: 110, easing: ENTER_EASE, fill: "both" },
      ),
      arrowOut.animate(
        [
          { transform: "translate3d(0%, 0%, 0)" },
          { transform: "translate3d(125%, -125%, 0)" },
        ],
        { duration: 340, easing: EXIT_EASE, fill: "forwards" },
      ),
      arrowIn.animate(
        [
          { transform: "translate3d(-125%, 125%, 0)" },
          { transform: "translate3d(0%, 0%, 0)" },
        ],
        { duration: 400, delay: 100, easing: ENTER_EASE, fill: "both" },
      ),
    ];
  }, [reducedMotion]);

  const handleLeave = useCallback(() => {
    setActive(false);
  }, []);

  return (
    <Link
      href={href}
      onClick={onClick}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      className={`relative items-center gap-1.5 pb-0.5 text-[17px] transition-colors duration-300 ${active ? "text-[#cc5500]" : "text-[#444]"
        } ${className}`}
    >
      <span>{label}</span>

      <span
        className="relative inline-flex size-[12px] shrink-0 items-center justify-center overflow-hidden"
        aria-hidden="true"
      >
        <span
          ref={arrowOutRef}
          className="inline-flex items-center justify-center will-change-transform"
        >
          <ArrowGlyph />
        </span>
        <span
          ref={arrowInRef}
          className="absolute inset-0 inline-flex items-center justify-center will-change-transform"
          style={{ transform: "translate3d(-125%, 125%, 0)" }}
        >
          <ArrowGlyph />
        </span>
      </span>

      <span
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px overflow-hidden"
        aria-hidden="true"
      >
        <span
          ref={lineOutRef}
          className="block h-full w-full bg-[#bdbdbd] will-change-transform"
        />
        <span
          ref={lineInRef}
          className={`absolute inset-0 block h-full w-full transition-colors duration-300 will-change-transform ${active ? "bg-[#cc5500]" : "bg-[#bdbdbd]"
            }`}
          style={{ transform: "translate3d(-105%, 0, 0)" }}
        />
      </span>
    </Link>
  );
}
