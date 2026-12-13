"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { type ReactNode, useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const CLOSE_ENTER_PROGRESS = 0.46;

export function AboutGrayToWhiteTransition({
  children,
}: {
  children: ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;

    const recognitionPanel = wrap.querySelector<HTMLElement>(
      "[data-recognition-panel]",
    );
    const closePanel = wrap.querySelector<HTMLElement>("[data-close-panel]");
    const closeItems = closePanel
      ? Array.from(closePanel.querySelectorAll<HTMLElement>("[data-close-item]"))
      : [];
    const glow = wrap.querySelector<HTMLElement>("[data-recognition-glow]");
    if (!recognitionPanel || !closePanel) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const ctx = gsap.context(() => {
      const targets = closeItems.length > 0 ? closeItems : [closePanel];
      let closeShown = false;

      gsap.set(wrap, { backgroundColor: "#ececec" });
      gsap.set(recognitionPanel, { opacity: 1, y: 0 });
      gsap.set(closePanel, { opacity: 0, pointerEvents: "none" });
      gsap.set(targets, { y: 34, opacity: 0 });
      if (glow) gsap.set(glow, { opacity: 1 });

      const showClose = () => {
        if (closeShown) return;
        closeShown = true;
        closePanel.style.pointerEvents = "auto";
        gsap.killTweensOf([closePanel, ...targets]);
        gsap.set(closePanel, { opacity: 1 });
        gsap.fromTo(
          targets,
          { y: 34, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: "power3.out",
            clearProps: "transform",
            overwrite: true,
          },
        );
      };

      const hideClose = () => {
        if (!closeShown) return;
        closeShown = false;
        closePanel.style.pointerEvents = "none";
        gsap.killTweensOf([closePanel, ...targets]);
        gsap.to(closePanel, {
          opacity: 0,
          duration: 0.22,
          ease: "power2.out",
          onComplete: () => {
            if (!closeShown) {
              gsap.set(targets, { y: 34, opacity: 0 });
            }
          },
        });
      };

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        onUpdate: () => {
          if (tl.progress() >= CLOSE_ENTER_PROGRESS) {
            showClose();
          } else {
            hideClose();
          }
        },
        scrollTrigger: {
          trigger: wrap,
          start: "top top",
          end: () => `+=${window.innerHeight * 1.4}`,
          pin: true,
          scrub: 0.65,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          refreshPriority: 0,
        },
      });

      // Lift/fade Recognition content out in place (0.10 -> 0.38) before Close triggers at 0.46
      tl.to(
        recognitionPanel,
        { opacity: 0, y: -44, duration: 0.28, ease: "power2.in" },
        0.1,
      );

      if (glow) {
        tl.to(glow, { opacity: 0, duration: 0.32, ease: "sine.inOut" }, 0.16);
      }

      // Smoothly interpolate shared background gray (#ececec) -> white (#ffffff) (0.18 -> 0.54)
      tl.to(
        wrap,
        { backgroundColor: "#ffffff", duration: 0.36, ease: "sine.inOut" },
        0.18,
      );

      tl.to({}, { duration: 0.46 }, 0.54);

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrapRef}
      className="relative h-[100svh] overflow-hidden bg-[#ececec] motion-reduce:h-auto motion-reduce:bg-transparent"
    >
      {children}
    </div>
  );
}
