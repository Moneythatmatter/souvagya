"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

const SELECTOR =
  "h1:not([data-melty-text]):not([data-gsap-reveal]), h2:not([data-melty-text]):not([data-gsap-reveal]), h3:not([data-melty-text]):not([data-gsap-reveal])";
const DURATION_MS = 1400;
const revealed = new WeakSet<Element>();

function play(heading: Element) {
  if (revealed.has(heading)) return;
  revealed.add(heading);
  heading.animate(
    [
      { opacity: 0, transform: "translateY(26px)" },
      { opacity: 1, transform: "translateY(0px)" },
    ],
    {
      duration: DURATION_MS,
      easing: "cubic-bezier(0.22, 1, 0.36, 1)",
      fill: "both",
    },
  );
}

function inView(heading: Element) {
  const rect = heading.getBoundingClientRect();
  const height = window.innerHeight || 800;
  return rect.top < height * 0.9 && rect.bottom > 0;
}

export function TitleAppear() {
  const pathname = usePathname();

  useLayoutEffect(() => {
    const headings = Array.from(document.querySelectorAll(SELECTOR)).filter(
      (heading) => !heading.closest("[data-rise]"),
    );
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce) {
      headings.forEach((heading) => revealed.add(heading));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          play(entry.target);
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.25, rootMargin: "0px 0px -6% 0px" },
    );

    headings.forEach((heading) => {
      if (revealed.has(heading)) return;
      if (inView(heading)) {
        play(heading);
        return;
      }
      observer.observe(heading);
    });

    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
