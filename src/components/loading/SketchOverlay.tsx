"use client";

import { motion } from "framer-motion";

export function SketchOverlay({ show }: { show: boolean }) {
  if (!show) return null;

  const paths = [
    "M 320 40 L 320 520",
    "M 180 200 L 460 200",
    "M 240 120 Q 320 80 400 120",
    "M 280 280 Q 320 240 360 280",
    "M 300 360 L 340 420",
    "M 260 440 Q 320 480 380 440",
    "M 200 300 Q 260 260 320 300 Q 380 340 440 300",
  ];

  return (
    <svg
      className="pointer-events-none absolute inset-0 z-[25] h-full w-full"
      viewBox="0 0 640 560"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
    >
      {paths.map((d, i) => (
        <motion.path
          key={d}
          d={d}
          fill="none"
          stroke="rgba(120, 120, 120, 0.35)"
          strokeWidth={0.75}
          strokeDasharray="4 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{
            duration: 1.8,
            delay: 0.15 * i,
            ease: "easeInOut",
          }}
        />
      ))}
      <motion.ellipse
        cx="320"
        cy="300"
        rx="95"
        ry="140"
        fill="none"
        stroke="rgba(100, 100, 100, 0.2)"
        strokeWidth={0.5}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 2.2, delay: 0.3, ease: "easeInOut" }}
      />
    </svg>
  );
}