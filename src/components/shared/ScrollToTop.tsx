"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger);

const EXCLUDED_PATH = "/contact";

function resetDocumentScrollTop() {
  const html = document.documentElement;
  const previousBehavior = html.style.scrollBehavior;
  html.style.scrollBehavior = "auto";
  html.scrollTop = 0;
  document.body.scrollTop = 0;
  html.style.scrollBehavior = previousBehavior;
}

export function ScrollToTop() {
  const pathname = usePathname();
  const isInitialMountRef = useRef(true);

  useLayoutEffect(() => {
    const isInitialMount = isInitialMountRef.current;
    isInitialMountRef.current = false;

    if (pathname === EXCLUDED_PATH) {
      if ("scrollRestoration" in window.history) {
        window.history.scrollRestoration = "auto";
      }
      ScrollTrigger.clearScrollMemory("auto");
      return;
    }

    // Prevent browser and GSAP ScrollTrigger from restoring old scroll offsets
    // on refresh, direct load, or ScrollTrigger.refresh().
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
    ScrollTrigger.clearScrollMemory("manual");

    // For SPA route transitions, Next.js handles scrolling the destination page
    // to top after commit via `<html data-scroll-behavior="smooth">`.
    // Only reset here on initial load/reload if the browser restored an offset.
    if (isInitialMount && !window.location.hash && window.scrollY > 0) {
      resetDocumentScrollTop();
    }

    const handlePageShow = (event: PageTransitionEvent) => {
      if (
        event.persisted &&
        window.location.pathname !== EXCLUDED_PATH &&
        !window.location.hash
      ) {
        ScrollTrigger.clearScrollMemory("manual");
        resetDocumentScrollTop();
      }
    };

    window.addEventListener("pageshow", handlePageShow);
    return () => {
      window.removeEventListener("pageshow", handlePageShow);
    };
  }, [pathname]);

  return null;
}
