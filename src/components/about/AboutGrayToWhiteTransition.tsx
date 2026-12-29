"use client";

import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  createContext,
  type ReactNode,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  CalligraphySignature,
  type CalligraphySignatureProps,
} from "@/components/shared/CalligraphySignature";

gsap.registerPlugin(ScrollTrigger);

const CLOSE_ENTER_PROGRESS = 0.46;

const CloseActiveContext = createContext(false);

export function AboutCloseSignature(
  props: Omit<CalligraphySignatureProps, "trigger" | "active">,
) {
  const active = useContext(CloseActiveContext);
  return <CalligraphySignature {...props} trigger="manual" active={active} />;
}

export function AboutCloseUnderline({
  delay = 2.15,
  className = "",
}: {
  delay?: number;
  className?: string;
}) {
  const active = useContext(CloseActiveContext);
  const reducedMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 280 20"
      fill="none"
      className={`pointer-events-none ${className}`}
      aria-hidden
    >
      <motion.path
        d="M6 16C84 4 196 3 274 9"
        stroke="#cc5500"
        strokeWidth="2.4"
        strokeLinecap="round"
        initial={
          reducedMotion
            ? { pathLength: 1, opacity: 0.9 }
            : { pathLength: 0, opacity: 0 }
        }
        animate={
          reducedMotion || active
            ? { pathLength: 1, opacity: 0.9 }
            : { pathLength: 0, opacity: 0 }
        }
        transition={
          reducedMotion
            ? { duration: 0 }
            : {
                pathLength: {
                  duration: 0.65,
                  delay,
                  ease: [0.22, 1, 0.36, 1],
                },
                opacity: { duration: 0.15, delay: Math.max(0, delay - 0.05) },
              }
        }
      />
    </svg>
  );
}

export function AboutGrayToWhiteTransition({
  children,
}: {
  children: ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [closeActive, setCloseActive] = useState(false);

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
    const keytagFloat = closePanel?.querySelector<HTMLElement>(
      "[data-close-keytag-float]",
    );
    const glow = wrap.querySelector<HTMLElement>("[data-recognition-glow]");
    if (!recognitionPanel || !closePanel) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      return;
    }

    const ctx = gsap.context(() => {
      const targets = closeItems.length > 0 ? closeItems : [closePanel];
      let closeShown = false;

      gsap.set(wrap, { backgroundColor: "#ececec" });
      gsap.set(recognitionPanel, { opacity: 1, y: 0 });
      gsap.set(closePanel, { opacity: 0, pointerEvents: "none" });
      gsap.set(targets, { y: 34, opacity: 0 });
      if (glow) gsap.set(glow, { opacity: 1 });

      if (keytagFloat) {
        gsap.fromTo(
          keytagFloat,
          { y: 6, rotation: -1.4 },
          {
            y: -14,
            rotation: 1.4,
            duration: 2.5,
            ease: "sine.inOut",
            repeat: -1,
            yoyo: true,
          },
        );
      }

      const showClose = () => {
        if (closeShown) return;
        closeShown = true;
        closePanel.style.pointerEvents = "auto";
        setCloseActive(true);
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
        setCloseActive(false);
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

      // Smoothly interpolate shared background gray (#ececec) -> warm off-white (#fcfaf9) (0.18 -> 0.54)
      tl.to(
        wrap,
        { backgroundColor: "#fcfaf9", duration: 0.36, ease: "sine.inOut" },
        0.18,
      );

      tl.to({}, { duration: 0.46 }, 0.54);

      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <CloseActiveContext.Provider value={closeActive}>
      <div
        ref={wrapRef}
        className="relative h-[100svh] overflow-hidden bg-[#ececec] motion-reduce:h-auto motion-reduce:bg-transparent"
      >
        {children}
      </div>
    </CloseActiveContext.Provider>
  );
}
