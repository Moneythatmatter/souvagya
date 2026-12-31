"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type WheelEvent as ReactWheelEvent,
} from "react";

export type GalleryPhoto = {
  id: string;
  src: string;
  alt: string;
  aspect: number;
};

type SpatialGalleryProps = {
  photos: GalleryPhoto[];
};

const DRAG_THRESHOLD_PX = 6;

export function SpatialGallery({ photos }: SpatialGalleryProps) {
  const reducedMotion = useReducedMotion();
  const stageRef = useRef<HTMLDivElement>(null);
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [stageSize, setStageSize] = useState({ width: 960, height: 600 });
  const [isDragging, setIsDragging] = useState(false);

  // Mutable animation state kept outside React renders for smooth 60fps orbit physics.
  const orbitRef = useRef({
    angle: 0,
    velocity: 0,
    spread: reducedMotion ? 1 : 0.2,
    inView: Boolean(reducedMotion),
    pointerDown: false,
    pointerId: -1,
    lastX: 0,
    lastY: 0,
    dragDistance: 0,
    suppressClick: false,
  });

  // Track stage size so elliptical orbit radii adapt cleanly from mobile to desktop.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const updateSize = () => {
      const rect = stage.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize({ width: rect.width, height: rect.height });
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  // Fan cards outward into their spatial ring once the gallery enters the viewport.
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || reducedMotion) {
      orbitRef.current.inView = true;
      orbitRef.current.spread = 1;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          orbitRef.current.inView = true;
          observer.disconnect();
        }
      },
      { threshold: 0.15 },
    );

    observer.observe(stage);
    return () => observer.disconnect();
  }, [reducedMotion]);

  // Organic orbital offsets; keep the ring crisp and collision-free when crowded.
  const slotConfigs = useMemo(
    () =>
      photos.map((photo, index) => {
        const baseFraction = index / photos.length;
        const radiusJitter =
          photos.length > 10 ? 1 : 0.96 + ((index * 37) % 9) / 100;
        const floatPhase = index * 1.15;
        return {
          ...photo,
          baseFraction,
          radiusJitter,
          floatPhase,
        };
      }),
    [photos],
  );

  // Precompute an arc-length lookup table so cards stay evenly spaced at left, right, top, and bottom.
  const arcTable = useMemo(() => {
    const isCompact = stageSize.width < 640;
    const maxRx = Math.max(80, stageSize.width * 0.5 - (isCompact ? 48 : 74));
    const maxRy = Math.max(100, stageSize.height * 0.5 - (isCompact ? 68 : 74));
    const rx = Math.min(
      isCompact ? stageSize.width * 0.37 : photos.length > 10 ? 560 : 390,
      maxRx,
    );
    const ry = Math.min(
      isCompact ? stageSize.height * 0.35 : photos.length > 10 ? 258 : 225,
      maxRy,
    );

    const SAMPLES = 360;
    const cumLen = new Float64Array(SAMPLES + 1);
    let prevX = rx;
    let prevY = 0;
    for (let i = 1; i <= SAMPLES; i++) {
      const a = (i / SAMPLES) * Math.PI * 2;
      const x = Math.cos(a) * rx;
      const y = Math.sin(a) * ry;
      cumLen[i] = cumLen[i - 1] + Math.hypot(x - prevX, y - prevY);
      prevX = x;
      prevY = y;
    }

    const totalLen = cumLen[SAMPLES] || 1;
    const thetaForFraction = (rawFrac: number) => {
      const frac = ((rawFrac % 1) + 1) % 1;
      const target = frac * totalLen;
      let lo = 0;
      let hi = SAMPLES;
      while (lo < hi - 1) {
        const mid = (lo + hi) >> 1;
        if (cumLen[mid] < target) lo = mid;
        else hi = mid;
      }
      const seg = cumLen[hi] - cumLen[lo] || 1;
      const t = (target - cumLen[lo]) / seg;
      return ((lo + t) / SAMPLES) * Math.PI * 2;
    };

    return { rx, ry, thetaForFraction };
  }, [photos.length, stageSize.height, stageSize.width]);

  // Drive orbital rotation, inertia, gentle air-float, and depth scaling via rAF.
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const state = orbitRef.current;

      if (state.inView && state.spread < 0.999) {
        state.spread += (1 - state.spread) * Math.min(1, dt * 3.8);
      }

      if (!reducedMotion && !state.pointerDown) {
        state.angle += state.velocity * dt;
        state.velocity *= Math.pow(0.24, dt);
        if (Math.abs(state.velocity) < 0.0015) {
          state.velocity = 0;
        }
      }

      const rx = arcTable.rx * state.spread;
      const ry = arcTable.ry * state.spread;
      const angleFrac = state.angle / (Math.PI * 2);
      const timeSec = now / 1000;

      slotConfigs.forEach((slot, index) => {
        const el = tileRefs.current[index];
        if (!el) return;

        // Start from 12 o'clock (-0.25 turn) and walk at uniform arc length.
        const theta = arcTable.thetaForFraction(
          slot.baseFraction - 0.25 + angleFrac,
        );
        const x = Math.cos(theta) * rx * slot.radiusJitter;
        const y = Math.sin(theta) * ry * slot.radiusJitter;

        // Subtle continuous vertical bobbing when reduced motion is off.
        const bobY = reducedMotion
          ? 0
          : Math.sin(timeSec * 1.15 + slot.floatPhase) * 4;

        // Pseudo-3D depth wave: frames lower/frontward appear closer with richer scale.
        const depth = Math.sin(theta + 0.75);
        const scale =
          (0.92 + (depth + 1) * 0.065) * (0.72 + 0.28 * state.spread);
        const opacity = (0.82 + (depth + 1) * 0.09) * state.spread;
        const zIndex = Math.round(10 + (depth + 1) * 8);

        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), calc(-50% + ${(y + bobY).toFixed(2)}px), 0) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      });

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(rafId);
  }, [arcTable, reducedMotion, slotConfigs]);

  // Pointer drag rotation with movement threshold so clicks remain crisp.
  const handlePointerDown = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (e.button !== 0 && e.pointerType === "mouse") return;
      const state = orbitRef.current;
      state.pointerDown = true;
      state.pointerId = e.pointerId;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.dragDistance = 0;
      state.suppressClick = false;
      state.velocity = 0;
    },
    [],
  );

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      const state = orbitRef.current;
      if (!state.pointerDown || state.pointerId !== e.pointerId) return;

      const dx = e.clientX - state.lastX;
      const dy = e.clientY - state.lastY;
      state.lastX = e.clientX;
      state.lastY = e.clientY;
      state.dragDistance += Math.hypot(dx, dy);

      if (state.dragDistance > DRAG_THRESHOLD_PX) {
        if (!state.suppressClick) {
          state.suppressClick = true;
          setIsDragging(true);
          e.currentTarget.setPointerCapture(e.pointerId);
        }

        // Map horizontal and tangential drag into smooth orbital rotation.
        const deltaAngle =
          (dx - dy * 0.25) / Math.max(220, stageSize.width * 0.45);
        state.angle += deltaAngle;
        state.velocity = deltaAngle * 24;
      }
    },
    [stageSize.width],
  );

  const endPointerDrag = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    const state = orbitRef.current;
    if (!state.pointerDown || state.pointerId !== e.pointerId) return;

    state.pointerDown = false;
    state.pointerId = -1;
    setIsDragging(false);

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    if (state.suppressClick) {
      window.setTimeout(() => {
        orbitRef.current.suppressClick = false;
      }, 60);
    }
  }, []);

  // Rotate cleanly on horizontal trackpad swipes, and impart gentle spin from vertical scroll without trapping page scroll.
  const handleWheel = useCallback((e: ReactWheelEvent<HTMLDivElement>) => {
    const absX = Math.abs(e.deltaX);
    const absY = Math.abs(e.deltaY);

    if (absX > absY && absX > 1) {
      e.preventDefault();
      const clampedX = Math.max(-90, Math.min(90, e.deltaX));
      orbitRef.current.velocity = Math.max(
        -1.15,
        Math.min(1.15, orbitRef.current.velocity + clampedX * 0.0022),
      );
      return;
    }

    if (absY > 1) {
      const clampedY = Math.max(-90, Math.min(90, e.deltaY));
      orbitRef.current.velocity = Math.max(
        -1.15,
        Math.min(1.15, orbitRef.current.velocity + clampedY * 0.0018),
      );
    }
  }, []);

  const handleTileActivate = useCallback(
    (index: number) => {
      if (orbitRef.current.suppressClick) return;
      if (activeIndex === index) {
        setLightboxIndex(index);
        return;
      }
      setActiveIndex(index);
    },
    [activeIndex],
  );

  // Lightbox keyboard navigation and scroll lock.
  useEffect(() => {
    if (lightboxIndex === null) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxIndex(null);
      } else if (e.key === "ArrowRight") {
        setLightboxIndex((curr) =>
          curr === null ? null : (curr + 1) % photos.length,
        );
      } else if (e.key === "ArrowLeft") {
        setLightboxIndex((curr) =>
          curr === null ? null : (curr - 1 + photos.length) % photos.length,
        );
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, photos.length]);

  const activePhoto = photos[activeIndex] ?? photos[0];
  const prevPhoto = photos[(activeIndex - 1 + photos.length) % photos.length];
  const lightboxPhoto = lightboxIndex !== null ? photos[lightboxIndex] : null;

  // Compute balanced orbital tile sizing preserving each photo's editorial aspect ratio.
  const getTileDimensions = (aspect: number) => {
    const isCompact = stageSize.width < 640;
    const baseArea = isCompact
      ? photos.length > 10
        ? 3400
        : 6200
      : photos.length > 10
        ? 8200
        : 12800;
    const clampedAspect = Math.max(0.62, Math.min(1.85, aspect));
    const width = Math.round(Math.sqrt(baseArea * clampedAspect));
    const height = Math.round(width / clampedAspect);
    return { width, height };
  };

  // Compute focal center frame dimensions bounded comfortably within the stage.
  const centerMaxW = stageSize.width < 640 ? 190 : 340;
  const centerMaxH = stageSize.width < 640 ? 220 : 340;
  const centerAspect = Math.max(0.62, Math.min(1.75, activePhoto.aspect));
  const rawCenterW = Math.round(Math.min(centerMaxW, centerMaxH * centerAspect));
  const rawCenterH = Math.round(rawCenterW / centerAspect);

  return (
    <>
      <div className="mx-auto max-w-[1440px]">
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={endPointerDrag}
          onPointerCancel={endPointerDrag}
          onWheel={handleWheel}
          className={`relative mx-auto h-[460px] w-full overflow-hidden rounded-3xl select-none touch-pan-y sm:h-[580px] lg:h-[680px] ${isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
        >
          {/* Orbiting outer spatial frames */}
          {slotConfigs.map((photo, index) => {
            const { width, height } = getTileDimensions(photo.aspect);
            const isActive = index === activeIndex;

            return (
              <button
                key={photo.id}
                ref={(el) => {
                  tileRefs.current[index] = el;
                }}
                type="button"
                aria-label={`Focus ${photo.alt}`}
                onPointerEnter={(e) => {
                  if (
                    e.pointerType === "mouse" &&
                    !orbitRef.current.suppressClick
                  ) {
                    setActiveIndex(index);
                  }
                }}
                onFocus={() => setActiveIndex(index)}
                onClick={() => handleTileActivate(index)}
                style={{ width, height }}
                className={`group absolute top-1/2 left-1/2 overflow-hidden rounded-xl bg-[#f3f3f3] shadow-[0_12px_28px_rgba(0,0,0,0.09)] transition-[box-shadow,ring] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cc5500] ${isActive
                  ? "ring-2 ring-[#cc5500] ring-offset-2 ring-offset-white shadow-[0_16px_36px_rgba(204,85,0,0.18)]"
                  : "hover:ring-1 hover:ring-black/15"
                  }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  draggable={false}
                  className="pointer-events-none object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  sizes="180px"
                />
              </button>
            );
          })}

          {/* Center spotlight preview with stacked depth frame */}
          <div className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-6">
            <div className="relative flex items-center justify-center">
              {prevPhoto && (
                <div
                  aria-hidden
                  style={{
                    width: Math.round(rawCenterW * 0.92),
                    height: Math.round(rawCenterH * 0.92),
                  }}
                  className="pointer-events-none absolute -translate-x-2 translate-y-2 -rotate-3 overflow-hidden rounded-2xl bg-[#ececec] opacity-55 shadow-[0_18px_40px_rgba(0,0,0,0.12)] transition-all duration-500"
                >
                  <Image
                    src={prevPhoto.src}
                    alt=""
                    fill
                    draggable={false}
                    className="object-cover blur-[1px]"
                    sizes="300px"
                  />
                </div>
              )}

              <AnimatePresence mode="popLayout" initial={false}>
                <motion.button
                  key={activePhoto.id}
                  type="button"
                  onClick={() => setLightboxIndex(activeIndex)}
                  aria-label={`Open full view: ${activePhoto.alt}`}
                  style={{ width: rawCenterW, height: rawCenterH }}
                  initial={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.88, y: 10 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    reducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.94, y: -6 }
                  }
                  transition={{
                    type: "spring",
                    stiffness: 290,
                    damping: 25,
                    mass: 0.85,
                  }}
                  className="group pointer-events-auto relative overflow-hidden rounded-2xl bg-[#f3f3f3] shadow-[0_24px_60px_rgba(0,0,0,0.18)] ring-1 ring-black/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#cc5500]"
                >
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    fill
                    priority
                    draggable={false}
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                    sizes="(max-width: 640px) 200px, 320px"
                  />
                </motion.button>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox modal */}
      <AnimatePresence>
        {lightboxPhoto && lightboxIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.alt}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              aria-label="Close gallery preview"
              onClick={() => setLightboxIndex(null)}
              className="absolute top-4 right-4 z-10 flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:top-6 sm:right-6"
            >
              <X className="size-5" />
            </button>

            <button
              type="button"
              aria-label="Previous photo"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex(
                  (lightboxIndex - 1 + photos.length) % photos.length,
                );
              }}
              className="absolute left-3 z-10 flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:left-6"
            >
              <ChevronLeft className="size-5" />
            </button>

            <motion.div
              key={lightboxPhoto.id}
              initial={
                reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.94 }
              }
              animate={{ opacity: 1, scale: 1 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 300, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[85vh] max-w-4xl flex-col items-center gap-4"
            >
              <div
                className="relative overflow-hidden rounded-2xl bg-[#1a1a1a] shadow-2xl"
                style={{
                  width: "min(86vw, 760px)",
                  height: "min(70vh, 560px)",
                }}
              >
                <Image
                  src={lightboxPhoto.src}
                  alt={lightboxPhoto.alt}
                  fill
                  className="object-contain"
                  sizes="90vw"
                />
              </div>
              <div className="text-center text-sm text-white/90">
                <span>{lightboxPhoto.alt}</span>
              </div>
            </motion.div>

            <button
              type="button"
              aria-label="Next photo"
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIndex((lightboxIndex + 1) % photos.length);
              }}
              className="absolute right-3 z-10 flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20 sm:right-6"
            >
              <ChevronRight className="size-5" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
