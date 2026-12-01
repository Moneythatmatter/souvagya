"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const accent = "#cc5500";

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "My Journey", href: "/my-journey" },
  { label: "Leadership", href: "/leadership" },
  { label: "Recognition & Media", href: "/recognition" },
  { label: "Blogs", href: "/#blogs" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const drawer = (
    <>
      <button
        type="button"
        aria-label="Close menu"
        className={`fixed inset-0 z-[80] bg-black/35 transition-opacity lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={() => setOpen(false)}
      />

      <aside
        id="phone-menu"
        className={`fixed top-0 right-0 z-[90] flex h-dvh w-[min(84vw,320px)] flex-col bg-white px-7 pt-8 pb-10 shadow-[-12px_0_40px_rgba(0,0,0,0.08)] transition-transform duration-300 lg:hidden ${open ? "translate-x-0" : "pointer-events-none translate-x-full"}`}
      >
        <div className="flex items-center justify-between">
          <p
            className="font-[family-name:var(--font-fasthand)] text-[34px] leading-none text-[#e4e4e4] opacity-35"
            aria-hidden
          >
            menu
          </p>
          <button
            type="button"
            className="inline-flex size-10 items-center justify-center text-[#222]"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            <span className="relative block size-4">
              <span className="absolute top-1.5 left-0 h-0.5 w-4 rotate-45 bg-current" />
              <span className="absolute top-1.5 left-0 h-0.5 w-4 -rotate-45 bg-current" />
            </span>
          </button>
        </div>
        <nav className="mt-8 flex flex-col">
          {links.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-b border-[#f0f0f0] py-4 text-[18px] text-[#333] transition-colors hover:text-[#cc5500]"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          className="mt-8 inline-flex w-fit items-center gap-1.5 border-b border-[#bdbdbd] pb-0.5 text-[17px] text-[#444]"
          onClick={() => setOpen(false)}
        >
          Let&apos;s connect
          <span aria-hidden className="text-[11px]">
            ↗
          </span>
        </Link>
      </aside>
    </>
  );

  return (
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

          <nav className="hidden flex-1 items-center justify-center gap-7 text-[17px] text-[#8a8a8a] lg:flex">
            {links.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="whitespace-nowrap transition-colors hover:text-[#333]"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/contact"
            className="hidden shrink-0 items-center gap-1.5 border-b border-[#bdbdbd] pb-0.5 text-[17px] text-[#444] transition-colors hover:border-[#cc5500] hover:text-[#cc5500] lg:inline-flex"
          >
            Let&apos;s connect
            <span aria-hidden className="text-[11px]">
              ↗
            </span>
          </Link>

          <button
            type="button"
            className="relative z-[60] inline-flex size-10 items-center justify-center text-[#222] lg:hidden"
            aria-expanded={open}
            aria-controls="phone-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((value) => !value)}
          >
            <span className="relative block h-3.5 w-5">
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition ${open ? "top-1.5 rotate-45" : "top-0"}`}
              />
              <span
                className={`absolute top-1.5 left-0 h-0.5 w-5 bg-current transition ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`absolute left-0 h-0.5 w-5 bg-current transition ${open ? "top-1.5 -rotate-45" : "top-3"}`}
              />
            </span>
          </button>
        </div>
      </header>

      {mounted ? createPortal(drawer, document.body) : null}
    </>
  );
}
