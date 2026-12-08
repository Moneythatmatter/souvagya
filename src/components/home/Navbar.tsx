"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, X } from "lucide-react";

const accent = "#cc5500";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "My Journey", href: "/my-journey" },
  { label: "Leadership", href: "/leadership" },
  { label: "Recognition & Media", href: "/recognition" },
  { label: "Blogs", href: "/blogs" },
];


export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reducedMotion = useReducedMotion();
  const menuAreaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      if (
        menuAreaRef.current &&
        event.target instanceof Node &&
        !menuAreaRef.current.contains(event.target)
      ) {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("pointerdown", handlePointerDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  return (
<<<<<<< Updated upstream
    <header className="sticky top-0 z-50">
      <div
        className="pointer-events-none absolute inset-0 bg-white/30 backdrop-blur-xs"
        aria-hidden="true"
      />
      <div className="relative z-50 mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-6 py-5 lg:px-10 lg:py-6">
        <Link
          href="/"
          className="shrink-0 text-[13px] font-semibold tracking-[0.08em] uppercase sm:text-[16px] sm:tracking-[0.12em] lg:text-sm lg:tracking-[0.14em]"
          style={{ color: accent }}
          onClick={() => setOpen(false)}
        >
          Souvagya Mohapatra
        </Link>
=======
    <>
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm">
        <div className="relative z-50 mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-6 py-5 lg:px-10 lg:py-6">
          <Link
            href="/"
            className="shrink-0 text-[13px] font-semibold tracking-[0.08em] uppercase sm:text-[16px] sm:tracking-[0.12em] lg:text-sm lg:tracking-[0.14em]"
            style={{ color: accent }}
            onClick={() => setOpen(false)}
          >
            Souvagya Mohapatra
          </Link>

          <nav className="hidden flex-1 items-center justify-center gap-7 text-[17px] lg:flex">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group inline-flex flex-col whitespace-nowrap text-[#8a8a8a] transition-colors duration-300 hover:text-[#2a211c]"
              >
                <span className="block h-[1.35em] overflow-hidden leading-[1.35]">
                  <span className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
                    {item.label}
                  </span>
                  <span
                    aria-hidden
                    className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full motion-reduce:hidden"
                  >
                    {item.label}
                  </span>
                </span>
                <span
                  aria-hidden
                  className="mt-1.5 block h-[2px] w-full origin-left scale-x-0 bg-[#3d241c] transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] delay-75 group-hover:scale-x-100 motion-reduce:transition-none"
                />
              </Link>
            ))}
          </nav>

          <ArrowLinkCTA
            href="/contact"
            label="Let's connect"
            className="hidden shrink-0 lg:inline-flex"
          />
>>>>>>> Stashed changes

        <div ref={menuAreaRef} className="relative">
          <button
            type="button"
            className="cursor-pointer inline-flex items-center gap-2.5 rounded-full border border-[#d6d6d6] bg-white/90 px-4 py-1.5 text-[14px] font-medium text-[#222] transition-colors hover:border-[#b5b5b5] hover:bg-white"
            aria-expanded={open}
            aria-controls="site-nav-popover"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span>Menu</span>
            <span className="flex flex-col gap-[3.5px]" aria-hidden="true">
              <span className="block h-[1.25px] w-3.5 rounded-full bg-current" />
              <span className="block h-[1.25px] w-3.5 rounded-full bg-current" />
              <span className="block h-[1.25px] w-3.5 rounded-full bg-current" />
            </span>
          </button>

          <AnimatePresence>
            {open ? (
              <motion.div
                id="site-nav-popover"
                role="dialog"
                aria-label="Site navigation"
                initial={
                  reducedMotion
                    ? { opacity: 1 }
                    : { opacity: 0, y: -8, scale: 0.97 }
                }
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={
                  reducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: -6, scale: 0.98 }
                }
                transition={{
                  duration: reducedMotion ? 0.01 : 0.22,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="absolute top-full right-0 z-[70] mt-3 w-[min(90vw,390px)] origin-top-right rounded-[22px] border border-white/40 bg-gradient-to-br from-white/50 via-white/25 to-white/10 px-7 py-6 shadow-[0_8px_32px_rgba(31,38,135,0.15),inset_0_1px_0_rgba(255,255,255,0.7),inset_0_-1px_0_rgba(255,255,255,0.15)] backdrop-blur-lg backdrop-saturate-[1.8] sm:px-8 sm:py-7"              >
                <div className="flex items-center justify-between">
                  <p
                    className="text-[13px] font-semibold tracking-[0.16em] uppercase"
                    style={{ color: accent }}
                  >
                    Explore
                  </p>
                  <button
                    type="button"
                    aria-label="Close menu"
                    onClick={() => setOpen(false)}
                    className="inline-flex size-7 items-center justify-center rounded-full text-[#333] transition-colors hover:bg-black/5"
                  >
                    <X size={11} />
                  </button>
                </div>

                <nav className="mt-5 flex flex-col">
                  {links.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="group flex items-center justify-between py-3 text-[17px] text-[#222] transition-colors hover:text-[#cc5500]"
                      >
                        <span className="inline-flex items-center gap-2.5">
                          {isActive ? (
                            <span
                              className="size-1.5 rounded-full"
                              style={{ backgroundColor: accent }}
                              aria-hidden="true"
                            />
                          ) : null}
                          <span className={isActive ? "font-medium text-[#111]" : undefined}>
                            {item.label}
                          </span>
                        </span>
                        <ArrowUpRight size={11} />
                      </Link>
                    );
                  })}
                </nav>

                <div className="my-5 h-px w-full bg-[#e4e4e4]" aria-hidden="true" />

                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="group inline-flex items-center gap-2 text-[17px] font-normal transition-opacity hover:opacity-80"
                  style={{ color: accent }}
                >
                  <span>Let&apos;s connect</span>
                  <ArrowUpRight size={11} />
                </Link>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </div>
    </header>
  );
}
