"use client";

import { motion } from "framer-motion";

type SiteChromeProps = {
  lightText?: boolean;
};

export function SiteChrome({ lightText = true }: SiteChromeProps) {
  const text = lightText ? "text-white" : "text-neutral-800";
  const muted = lightText ? "text-white/90" : "text-neutral-600";

  return (
    <>
      <header className="pointer-events-none absolute inset-x-0 top-0 z-50 flex items-start justify-between px-6 py-6 md:px-10 md:py-8">
        <button
          type="button"
          className={`pointer-events-auto flex items-center gap-3 ${muted} text-[11px] tracking-[0.25em] uppercase`}
          aria-label="Open menu"
        >
          <span className="flex flex-col gap-[5px]">
            <span className={`block h-px w-5 ${lightText ? "bg-white" : "bg-neutral-800"}`} />
            <span className={`block h-px w-5 ${lightText ? "bg-white" : "bg-neutral-800"}`} />
          </span>
          Menu
        </button>

        <motion.p
          className={`font-[family-name:var(--font-fasthand)] text-2xl tracking-wide md:text-3xl ${text}`}
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          Maison
        </motion.p>

        <button
          type="button"
          className="pointer-events-auto flex h-8 w-8 items-center justify-center bg-white text-black shadow-sm"
          aria-label="Close"
        >
          <span className="text-sm leading-none">×</span>
        </button>
      </header>

      <footer className="pointer-events-none absolute inset-x-0 bottom-0 z-50 px-6 py-6 md:px-10 md:py-8">
        <motion.div
          className={`mx-auto flex max-w-lg flex-col items-center gap-4 text-center ${text}`}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <h1 className="text-lg font-light tracking-[0.35em] uppercase md:text-xl">
            Panthère Tunya
          </h1>
          <div
            className={`flex flex-col items-center gap-2 text-[10px] tracking-[0.3em] uppercase ${muted}`}
          >
            <span>Scroll to discover</span>
            <motion.span
              className={`flex h-9 w-9 items-center justify-center rounded-full border ${lightText ? "border-white/60" : "border-neutral-500/60"}`}
              animate={{ y: [0, 5, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            >
              ↓
            </motion.span>
          </div>
        </motion.div>

        <button
          type="button"
          className={`pointer-events-auto absolute right-6 bottom-6 text-[10px] tracking-[0.25em] uppercase md:right-10 md:bottom-8 ${muted}`}
        >
          Sound
        </button>
      </footer>
    </>
  );
}