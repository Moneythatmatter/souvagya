"use client";

import { useLayoutEffect, useRef, type ReactNode } from "react";

const STAGGER = 0.14;

export function RiseSequence({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const items = [...root.querySelectorAll<HTMLElement>("[data-rise]")];
    items.forEach((item, index) => {
      item.classList.add("rise-item");
      item.style.animationDelay = `${index * STAGGER}s`;
    });

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const show = () => {
      items.forEach((item) => {
        item.classList.remove("rise-pending");
        item.classList.add("is-shown");
      });
    };

    const rect = root.getBoundingClientRect();
    const inView = rect.top < window.innerHeight * 0.88 && rect.bottom > 80;
    if (inView) {
      show();
      return;
    }

    items.forEach((item) => item.classList.add("rise-pending"));

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        show();
        observer.disconnect();
      },
      { threshold: 0.22 },
    );
    observer.observe(root);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={rootRef} className={className}>
      {children}
    </div>
  );
}
