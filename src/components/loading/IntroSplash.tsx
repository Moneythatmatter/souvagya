"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const lines = [
  "Tourism, Luxury, Leadership:",
  "The Dynamic Journey of",
  "Souvagya Mohapatra",
];

export function IntroSplash() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#cc5503]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
    >
      <Image
        src="/images/loading-bg.webp"
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />

      <motion.div
        className="relative z-10 max-w-4xl px-8 text-center"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.85, ease: "easeOut" }}
      >
        {lines.map((line, index) => (
          <motion.p
            key={line}
            className="font-[family-name:var(--font-fasthand)] text-[clamp(1.75rem,5vw,2.65rem)] leading-[1.35] text-white"
            initial={{ opacity: 0, y: 10, filter: "blur(6px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{
              duration: 0.95,
              delay: 0.95 + index * 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {line}
          </motion.p>
        ))}
      </motion.div>
    </motion.div>
  );
}