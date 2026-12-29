"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useId, useRef, type RefObject } from "react";

gsap.registerPlugin(ScrollTrigger);

type Point = { x: number; y: number };

type TimelineScrollCurveProps = {
  containerRef: RefObject<HTMLDivElement | null>;
  d: string;
  dots: Point[];
  width: number;
  height: number;
  color: string;
  trackColor?: string;
  strokeWidth?: number;
  dotRadius?: number;
  dashArray?: string;
  showOnMobile?: boolean;
  topBleed?: number;
};

/**
 * Finds the arc-length along an SVG path closest to each milestone dot so dot
 * activation stays synchronized with the scroll-scrubbed stroke tip.
 */
function findDotLengths(
  path: SVGPathElement,
  dots: Point[],
  totalLength: number,
) {
  if (dots.length === 0 || totalLength <= 0) return [];
  const samples = Math.max(120, Math.min(600, Math.ceil(totalLength / 12)));
  const pts: { len: number; x: number; y: number }[] = [];
  for (let s = 0; s <= samples; s++) {
    const len = (s / samples) * totalLength;
    const pt = path.getPointAtLength(len);
    pts.push({ len, x: pt.x, y: pt.y });
  }

  return dots.map((dot, index) => {
    if (index === 0) return 0;
    let bestLen = 0;
    let bestDist = Infinity;
    for (const p of pts) {
      const dx = p.x - dot.x;
      const dy = p.y - dot.y;
      const dist = dx * dx + dy * dy;
      if (dist < bestDist) {
        bestDist = dist;
        bestLen = p.len;
      }
    }
    return bestLen;
  });
}

export function TimelineScrollCurve({
  containerRef,
  d,
  dots,
  width,
  height,
  color,
  trackColor = "#dedede",
  strokeWidth = 2.25,
  dotRadius = 6.5,
  dashArray,
  showOnMobile = false,
  topBleed = 40,
}: TimelineScrollCurveProps) {
  const maskId = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement>(null);
  const progressPathRef = useRef<SVGPathElement>(null);
  const dotRefs = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    const trigger = containerRef.current;
    const svg = svgRef.current;
    const progressPath = progressPathRef.current;
    if (!trigger || !svg || !progressPath || !d) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const totalLength = progressPath.getTotalLength();

    if (reduce || totalLength <= 0) {
      gsap.set(progressPath, {
        strokeDasharray: totalLength,
        strokeDashoffset: 0,
      });
      dotRefs.current.forEach((el) => {
        if (el) gsap.set(el, { scale: 1, opacity: 1 });
      });
      return;
    }

    const startPt = progressPath.getPointAtLength(0);
    const endPt = progressPath.getPointAtLength(totalLength);
    const startY = Math.round(startPt.y);
    const endY = Math.max(startY + 100, Math.round(endPt.y));
    const startTrigger =
      startY < 0 ? `top-=${Math.abs(startY)} 62%` : `top+=${startY} 62%`;
    const endTrigger =
      endY < 0 ? `top-=${Math.abs(endY)} 62%` : `top+=${endY} 62%`;

    const dotLengths = findDotLengths(progressPath, dots, totalLength);
    const activeState = dots.map(() => false);
    const dotEls = dotRefs.current.slice();

    const ctx = gsap.context(() => {
      gsap.set(progressPath, {
        strokeDasharray: totalLength,
        strokeDashoffset: totalLength,
      });

      dotEls.forEach((el) => {
        if (el) {
          gsap.set(el, {
            scale: 0,
            opacity: 0,
            transformOrigin: "center center",
          });
        }
      });

      gsap.to(progressPath, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger,
          start: startTrigger,
          end: endTrigger,
          scrub: 0.2,
          invalidateOnRefresh: true,
        },
        onUpdate(this: gsap.core.Tween) {
          const p = this.progress();
          const currentLen = p * totalLength;

          dotLengths.forEach((threshold, i) => {
            const dotEl = dotEls[i];
            if (!dotEl) return;
            const shouldBeActive =
              i === 0 ? p > 0.002 : currentLen >= threshold - 4;
            if (shouldBeActive === activeState[i]) return;
            activeState[i] = shouldBeActive;

            gsap.to(dotEl, {
              scale: shouldBeActive ? 1 : 0,
              opacity: shouldBeActive ? 1 : 0,
              duration: shouldBeActive ? 0.28 : 0.18,
              ease: shouldBeActive ? "back.out(2)" : "power2.in",
              overwrite: "auto",
            });
          });
        },
      });
    }, svg);

    ScrollTrigger.refresh();

    return () => {
      ctx.revert();
      gsap.killTweensOf(dotEls);
    };
  }, [containerRef, d, dots, width, height]);

  if (!d) return null;

  return (
    <svg
      ref={svgRef}
      className={`pointer-events-none absolute inset-0 h-full w-full overflow-visible ${
        showOnMobile ? "block" : "hidden lg:block"
      }`}
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      aria-hidden
    >
      {dashArray ? (
        <defs>
          <mask
            id={maskId}
            maskUnits="userSpaceOnUse"
            x={-40}
            y={-Math.max(40, topBleed)}
            width={width + 80}
            height={height + Math.max(40, topBleed) + 80}
          >
            <path
              ref={progressPathRef}
              d={d}
              fill="none"
              stroke="#ffffff"
              strokeWidth={strokeWidth + 4}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </mask>
        </defs>
      ) : null}

      {/* Gray unfilled track */}
      <path
        d={d}
        fill="none"
        stroke={trackColor}
        strokeWidth={strokeWidth}
        strokeDasharray={dashArray}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Scroll-scrubbed orange fill */}
      {dashArray ? (
        <path
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeDasharray={dashArray}
          strokeLinecap="round"
          strokeLinejoin="round"
          mask={`url(#${maskId})`}
        />
      ) : (
        <path
          ref={progressPathRef}
          d={d}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}

      {dots.map((dot, index) => (
        <g key={index}>
          <circle cx={dot.x} cy={dot.y} r={dotRadius} fill={trackColor} />
          <circle
            ref={(el) => {
              dotRefs.current[index] = el;
            }}
            cx={dot.x}
            cy={dot.y}
            r={dotRadius}
            fill={color}
          />
        </g>
      ))}
    </svg>
  );
}
