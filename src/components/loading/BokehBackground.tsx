"use client";

import { motion } from "framer-motion";

export function BokehBackground({ variant }: { variant: "emerald" | "paper" }) {
  const isEmerald = variant === "emerald";

  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-0"
        initial={false}
        animate={{
          background: isEmerald
            ? "radial-gradient(ellipse 120% 80% at 50% 20%, #1f6b52 0%, #0c3428 45%, #061a14 100%)"
            : "radial-gradient(ellipse 100% 100% at 50% 50%, #e8e6e3 0%, #d4d2cf 55%, #c5c3c0 100%)",
        }}
        transition={{ duration: 2.4, ease: [0.4, 0, 0.2, 1] }}
      />

      {isEmerald ? (
        <>
          {[...Array(14)].map((_, i) => (
            <motion.span
              key={i}
              className="absolute rounded-full bg-emerald-200/20 blur-xl"
              style={{
                width: 40 + (i % 5) * 28,
                height: 40 + (i % 5) * 28,
                left: `${8 + (i * 7) % 85}%`,
                top: `${5 + (i * 11) % 80}%`,
              }}
              animate={{
                x: [0, (i % 2 === 0 ? 18 : -14), 0],
                y: [0, (i % 3 === 0 ? 12 : -10), 0],
                opacity: [0.25, 0.55, 0.3],
              }}
              transition={{
                duration: 6 + (i % 4),
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
            />
          ))}
          <div
            className="absolute inset-0 opacity-40 mix-blend-overlay"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.5'/%3E%3C/svg%3E\")",
            }}
          />
        </>
      ) : (
        <>
          <motion.div
            className="absolute -left-[15%] -top-[10%] h-[55vh] w-[45vw] rounded-full bg-[#2d5c44]/35 blur-3xl"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2, ease: "easeOut" }}
          />
          <motion.div
            className="absolute -right-[12%] top-[5%] h-[50vh] w-[40vw] rounded-full bg-[#1e4634]/40 blur-3xl"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.2, delay: 0.15, ease: "easeOut" }}
          />
          <motion.div
            className="absolute -bottom-[8%] left-[20%] h-[40vh] w-[35vw] rounded-full bg-[#2a5540]/30 blur-3xl"
            initial={{ scale: 0.55, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2.1, delay: 0.25, ease: "easeOut" }}
          />
          <motion.div
            className="absolute -right-[5%] bottom-[15%] h-[35vh] w-[30vw] rounded-full bg-[#1a3d2e]/25 blur-3xl"
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 2, delay: 0.35, ease: "easeOut" }}
          />
          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='p'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23p)' opacity='0.4'/%3E%3C/svg%3E\")",
            }}
          />
        </>
      )}
    </div>
  );
}