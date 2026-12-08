"use client";

import { useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

type ArrowLinkCTAProps = {
  href: string;
  label: string;
  variant?: "nav" | "accent";
  external?: boolean;
  className?: string;
  onClick?: () => void;
};

const EXIT_EASE = "cubic-bezier(0.65, 0, 0.35, 1)";
const ENTER_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function ArrowGlyph({ className = "size-[11px]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 12 12"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.35}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M2.5 9.5L9.5 2.5" />
      <path d="M4 2.5H9.5V8" />
    </svg>
  );
}

export function ArrowLinkCTA({
  href,
  label,
  variant = "nav",
  external = false,
  className = "",
  onClick,
}: ArrowLinkCTAProps) {
  const reducedMotion = useReducedMotion();
  const [active, setActive] = useState(false);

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

    const arrowOut = arrowOutRef.current;
    const arrowIn = arrowInRef.current;
    if (!arrowOut || !arrowIn) return;

    animsRef.current = [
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

  const isAccent = variant === "accent";
  const textToneClass = isAccent
    ? "text-[#cc5500]"
    : active
      ? "text-[#cc5500]"
      : "text-[#444]";
  const variantLayoutClass = isAccent
    ? "inline-flex w-full justify-center pb-3 text-[15px] font-medium tracking-[0.02em]"
    : "pb-0.5 text-[17px]";
  const arrowClass = isAccent ? "size-[12px]" : "size-[11px]";

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      onFocus={handleEnter}
      onBlur={handleLeave}
      className={`group relative flex-col transition-colors duration-300 ${variantLayoutClass} ${textToneClass} ${className}`}
    >
      <span className="inline-flex items-center gap-1.5">
        <span className="block h-[1.35em] overflow-hidden leading-[1.35]">
          <span className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full group-focus:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
            {label}
          </span>
          <span
            aria-hidden
            className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full group-focus:-translate-y-full motion-reduce:hidden"
          >
            {label}
          </span>
        </span>

        <span
          className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden ${
            isAccent ? "size-[13px]" : "size-[12px]"
          }`}
          aria-hidden="true"
        >
          <span
            ref={arrowOutRef}
            className="inline-flex items-center justify-center will-change-transform"
          >
            <ArrowGlyph className={arrowClass} />
          </span>
          <span
            ref={arrowInRef}
            className="absolute inset-0 inline-flex items-center justify-center will-change-transform"
            style={{ transform: "translate3d(-125%, 125%, 0)" }}
          >
            <ArrowGlyph className={arrowClass} />
          </span>
        </span>
      </span>

      <span
        aria-hidden
        className="mt-1.5 block h-[2px] w-full origin-left scale-x-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] delay-75 group-hover:scale-x-100 group-focus:scale-x-100 motion-reduce:transition-none"
      />
    </Link>
  );
}
