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

function createBlobs(width: number, height: number): Blob[] {
  const cx = width * 0.5;
  const cy = height * 0.48;
  const seeds = [
    { x: cx, y: cy, max: Math.max(width, height) * 0.72, speed: 3.2 },
    { x: cx - width * 0.1, y: cy - height * 0.06, max: width * 0.42, speed: 2.6 },
    { x: cx + width * 0.12, y: cy + height * 0.04, max: width * 0.38, speed: 2.8 },
    { x: cx, y: cy + height * 0.1, max: width * 0.35, speed: 2.3 },
    { x: cx - width * 0.2, y: cy + height * 0.02, max: width * 0.3, speed: 2.1 },
    { x: cx + width * 0.18, y: cy - height * 0.1, max: width * 0.28, speed: 2.2 },
  ];

  return seeds.map((s, i) => ({
    x: s.x,
    y: s.y,
    radius: 12 + i * 6,
    maxRadius: s.max,
    speed: s.speed,
    wobble: i * 0.65,
  }));
}

export function SmokeCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const startRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let blobs: Blob[] = [];
    let raf = 0;
    startRef.current = null;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(rect.width, 1);
      const h = Math.max(rect.height, 1);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      blobs = createBlobs(w, h);
    };

    resize();
    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    window.addEventListener("resize", resize);

    const draw = (time: number) => {
      if (startRef.current === null) startRef.current = time;
      const t = (time - startRef.current) * 0.001;
      const { width, height } = canvas.getBoundingClientRect();
      if (width < 1 || height < 1) {
        raf = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const fog = ctx.createLinearGradient(0, 0, width, height);
      fog.addColorStop(0, "rgba(165, 162, 158, 0.94)");
      fog.addColorStop(0.45, "rgba(148, 145, 140, 0.96)");
      fog.addColorStop(1, "rgba(130, 127, 122, 0.95)");
      ctx.fillStyle = fog;
      ctx.fillRect(0, 0, width, height);

      for (let i = 0; i < 8; i++) {
        const px =
          width * 0.5 +
          Math.sin(t * 0.4 + i * 1.7) * width * 0.35 +
          Math.cos(t * 0.25 + i) * 40;
        const py =
          height * 0.4 +
          Math.cos(t * 0.35 + i * 1.3) * height * 0.25 +
          Math.sin(t * 0.3 + i) * 30;
        const pr = 90 + Math.sin(t + i) * 25;
        const wisp = ctx.createRadialGradient(px, py, 0, px, py, pr);
        wisp.addColorStop(0, "rgba(255, 255, 255, 0.35)");
        wisp.addColorStop(0.5, "rgba(255, 255, 255, 0.12)");
        wisp.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = wisp;
        ctx.beginPath();
        ctx.arc(px, py, pr, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalCompositeOperation = "destination-out";
      for (const blob of blobs) {
        if (blob.radius < blob.maxRadius) blob.radius += blob.speed;
        const r = blob.radius + Math.sin(time * 0.002 + blob.wobble) * 10;
        const hole = ctx.createRadialGradient(blob.x, blob.y, 0, blob.x, blob.y, r);
        hole.addColorStop(0, "rgba(0, 0, 0, 1)");
        hole.addColorStop(0.5, "rgba(0, 0, 0, 0.9)");
        hole.addColorStop(0.75, "rgba(0, 0, 0, 0.4)");
        hole.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = hole;
        ctx.beginPath();
        ctx.arc(blob.x, blob.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      ctx.globalCompositeOperation = "lighter";
      for (const blob of blobs) {
        const edge = blob.radius * 0.9;
        const glow = ctx.createRadialGradient(
          blob.x,
          blob.y,
          edge * 0.5,
          blob.x,
          blob.y,
          edge
        );
        glow.addColorStop(0, "rgba(255, 255, 255, 0)");
        glow.addColorStop(0.7, "rgba(255, 255, 255, 0.25)");
        glow.addColorStop(1, "rgba(255, 255, 255, 0)");
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(blob.x, blob.y, edge, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalCompositeOperation = "source-over";

      raf = requestAnimationFrame(draw);
    };

    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      width={1920}
      height={1080}
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      aria-hidden
    />
  );
}