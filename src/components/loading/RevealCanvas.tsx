"use client";

import { useEffect, useRef } from "react";

type Blob = {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
  wobble: number;
};

type RevealCanvasProps = {
  active: boolean;
  onComplete?: () => void;
  durationMs?: number;
};

function createBlobs(width: number, height: number): Blob[] {
  const cx = width * 0.5;
  const cy = height * 0.38;
  const seeds = [
    { x: cx, y: cy, max: Math.max(width, height) * 0.55, speed: 2.8 },
    { x: cx - width * 0.12, y: cy - height * 0.08, max: width * 0.35, speed: 2.2 },
    { x: cx + width * 0.14, y: cy + height * 0.05, max: width * 0.32, speed: 2.4 },
    { x: cx, y: cy + height * 0.12, max: width * 0.28, speed: 2.0 },
    { x: cx - width * 0.22, y: cy + height * 0.02, max: width * 0.25, speed: 1.8 },
    { x: cx + width * 0.2, y: cy - height * 0.12, max: width * 0.22, speed: 1.9 },
  ];

  return seeds.map((s, i) => ({
    x: s.x,
    y: s.y,
    radius: 8 + i * 4,
    maxRadius: s.max,
    speed: s.speed,
    wobble: i * 0.7,
  }));
}

export function RevealCanvas({
  active,
  onComplete,
  durationMs = 4200,
}: RevealCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const completedRef = useRef(false);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    if (!active) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    completedRef.current = false;
    startRef.current = null;

    let blobs: Blob[] = [];
    let raf = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      blobs = createBlobs(width, height);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawFrame = (time: number) => {
      if (startRef.current === null) startRef.current = time;
      const elapsed = time - startRef.current;
      const { width, height } = canvas.getBoundingClientRect();

      ctx.clearRect(0, 0, width, height);

      const base = ctx.createLinearGradient(0, 0, width, height);
      base.addColorStop(0, "rgba(8, 42, 32, 0.97)");
      base.addColorStop(0.5, "rgba(12, 58, 44, 0.95)");
      base.addColorStop(1, "rgba(6, 32, 24, 0.98)");
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = "destination-out";
      for (const blob of blobs) {
        if (blob.radius < blob.maxRadius) {
          blob.radius += blob.speed;
        }
        const r = blob.radius + Math.sin(time * 0.002 + blob.wobble) * 6;
        const g = ctx.createRadialGradient(blob.x, blob.y, 0, blob.x, blob.y, r);
        g.addColorStop(0, "rgba(0, 0, 0, 1)");
        g.addColorStop(0.45, "rgba(0, 0, 0, 0.85)");
        g.addColorStop(0.75, "rgba(0, 0, 0, 0.35)");
        g.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(blob.x, blob.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      ctx.globalCompositeOperation = "lighter";
      for (const blob of blobs) {
        const edge = blob.radius * 0.92;
        const fog = ctx.createRadialGradient(
          blob.x,
          blob.y,
          edge * 0.55,
          blob.x,
          blob.y,
          edge
        );
        fog.addColorStop(0, "rgba(255, 255, 255, 0)");
        fog.addColorStop(0.65, "rgba(255, 255, 255, 0.08)");
        fog.addColorStop(0.85, "rgba(255, 255, 255, 0.22)");
        fog.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = fog;
        ctx.beginPath();
        ctx.arc(blob.x, blob.y, edge, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      const allExpanded = blobs.every((b) => b.radius >= b.maxRadius * 0.98);
      if (elapsed >= durationMs && allExpanded && !completedRef.current) {
        completedRef.current = true;
        onComplete?.();
        return;
      }

      raf = requestAnimationFrame(drawFrame);
    };

    raf = requestAnimationFrame(drawFrame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, [active, durationMs, onComplete]);

  if (!active) return null;

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-30 h-full w-full"
      aria-hidden
    />
  );
}