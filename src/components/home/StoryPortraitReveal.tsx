"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger);

type StoryPortraitRevealProps = {
  children: ReactNode;
  className?: string;
};


export function StoryPortraitReveal({
  children,
  className = "",
}: StoryPortraitRevealProps) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const targetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const trigger = triggerRef.current;
    const target = targetRef.current;
    if (!trigger || !target) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      gsap.set(target, { y: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        target,
        { y: 72, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.95,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: {
            trigger,
            start: "top 82%",
            once: true,
          },
        },
      );
    }, triggerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={triggerRef} className={className}>
      <div ref={targetRef} className="will-change-transform">
        {children}
      </div>
    </div>
  );
}
