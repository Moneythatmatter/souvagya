"use client";

import { useEffect, useRef } from "react";

type Plume = {
  angle: number;
  reach: number;
  maxReach: number;
  size: number;
  stretch: number;
  speed: number;
  curl: number;
};

type BleedSpot = {
  originX: number;
  originY: number;
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  speed: number;
  phase: number;
  plumes: Plume[];
};

const LINES = [
  "Tourism, Luxury, Leadership:",
  "The Dynamic Journey of",
  "Souvagya Mohapatra",
];

const HOLD_MS = 3200;
const BLEED_MS = 4600;

function createPlumes(count: number, spin: number): Plume[] {
  return Array.from({ length: count }, (_, i) => {
    const jitter = ((i * 47 + spin * 13) % 17) / 17;
    return {
      angle: i * 2.399 + spin * 0.7 + jitter,
      reach: 0.08 + jitter * 0.28,
      maxReach: 0.85 + jitter * 0.5,
      size: 0.46 + jitter * 0.38,
      stretch: 1.05 + jitter * 0.4,
      speed: 0.45 + jitter * 0.55,
      curl: 0.8 + jitter * 1.6,
    };
  });
}

function createSpots(width: number, height: number): BleedSpot[] {
  const cx = width * 0.5;
  const cy = height * 0.46;
  const cover = Math.hypot(width, height) * 0.58;
  const seeds = [
    { x: cx, y: cy, max: cover, speed: 2.2, primary: true },
    { x: cx - width * 0.08, y: cy - height * 0.05, max: width * 0.38, speed: 1.65 },
    { x: cx + width * 0.1, y: cy + height * 0.03, max: width * 0.34, speed: 1.7 },
    { x: cx, y: cy + height * 0.1, max: width * 0.3, speed: 1.5 },
    { x: cx - width * 0.16, y: cy + height * 0.02, max: width * 0.26, speed: 1.4 },
    { x: width * 0.06, y: height * 0.08, max: cover, speed: 2.05, primary: true },
    { x: width * 0.16, y: height * 0.04, max: width * 0.3, speed: 1.55 },
    { x: width * 0.02, y: height * 0.2, max: width * 0.26, speed: 1.45 },
    { x: width * 0.94, y: height * 0.92, max: cover, speed: 2.05, primary: true },
    { x: width * 0.84, y: height * 0.96, max: width * 0.3, speed: 1.55 },
    { x: width * 0.98, y: height * 0.78, max: width * 0.26, speed: 1.45 },
  ];

  return seeds.map((s, i) => ({
    originX: s.x,
    originY: s.y,
    x: s.x,
    y: s.y,
    radius: s.primary ? 14 : 8 + (i % 4) * 4,
    maxRadius: s.max,
    speed: s.speed,
    phase: i * 1.35,
    plumes: createPlumes(s.primary ? 10 : 6, i + 1),
  }));
}

function drawSmokeDisc(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  radius: number,
  stretch: number,
  squash: number,
  angle: number,
  dense: boolean
) {
  const r = Math.max(4, radius);
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.scale(stretch, squash);
  const grad = ctx.createRadialGradient(0, 0, r * 0.05, 0, 0, r);
  if (dense) {
    grad.addColorStop(0, "rgba(255, 255, 255, 1)");
    grad.addColorStop(0.42, "rgba(255, 255, 255, 0.94)");
    grad.addColorStop(0.72, "rgba(255, 255, 255, 0.42)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  } else {
    grad.addColorStop(0, "rgba(255, 255, 255, 0.72)");
    grad.addColorStop(0.38, "rgba(255, 255, 255, 0.4)");
    grad.addColorStop(0.7, "rgba(255, 255, 255, 0.14)");
    grad.addColorStop(1, "rgba(255, 255, 255, 0)");
  }
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(0, 0, r, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawInkSpread(ctx: CanvasRenderingContext2D, spot: BleedSpot, time: number) {
  const drift = time * 0.0004;
  spot.x = spot.originX + Math.sin(drift + spot.phase) * 26;
  spot.y = spot.originY + Math.cos(drift * 0.8 + spot.phase) * 18;

  const radius = Math.max(8, spot.radius);
  drawSmokeDisc(ctx, spot.x, spot.y, radius * 0.92, 1, 1, 0, true);

  for (const plume of spot.plumes) {
    plume.reach = Math.min(plume.maxReach, plume.reach + plume.speed * 0.0065);
    const curl = Math.sin(time * 0.0005 * plume.curl + plume.angle) * 0.7;
    const angle = plume.angle + curl;
    const dist = radius * (0.28 + plume.reach);
    const px = spot.x + Math.cos(angle) * dist;
    const py = spot.y + Math.sin(angle) * dist;
    const size = radius * plume.size * (0.42 + plume.reach * 0.48);
    drawSmokeDisc(ctx, px, py, size, plume.stretch, 0.78, angle + curl * 0.35, false);

    const side = angle + Math.PI / 2;
    const billow = Math.sin(time * 0.0007 + plume.angle * 2) * size * 0.28;
    drawSmokeDisc(
      ctx,
      px + Math.cos(side) * billow,
      py + Math.sin(side) * billow,
      size * 0.62,
      1.15,
      0.8,
      angle + 0.6,
      false
    );
  }
}

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  width: number,
  height: number
) {
  const ir = img.naturalWidth / img.naturalHeight;
  const cr = width / height;
  let dw = width;
  let dh = height;
  let dx = 0;
  let dy = 0;
  if (ir > cr) {
    dh = height;
    dw = height * ir;
    dx = (width - dw) / 2;
  } else {
    dw = width;
    dh = width / ir;
    dy = (height - dh) / 2;
  }
  ctx.drawImage(img, dx, dy, dw, dh);
}

const WRITE_START = 380;
const WRITE_END = 2860;
const LIFT_MS = 150;

function titleFont(width: number) {
  const raw =
    getComputedStyle(document.documentElement).getPropertyValue("--font-fasthand").trim() ||
    "cursive";
  const family = raw.split(",")[0].trim().replace(/^["']|["']$/g, "") || "cursive";
  const size = Math.min(42.4, Math.max(28, width * 0.05));
  return { family, size, lineH: size * 1.35 };
}

function drawNib(ctx: CanvasRenderingContext2D, x: number, y: number, size: number) {
  ctx.save();
  ctx.translate(x, y - size * 0.04);
  ctx.rotate(-0.7);
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.ellipse(0, 0, Math.max(1.6, size * 0.045), Math.max(2.4, size * 0.09), 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawWrittenLine(
  ctx: CanvasRenderingContext2D,
  line: string,
  x: number,
  y: number,
  size: number,
  shown: number
) {
  const full = ctx.measureText(line).width;
  if (shown >= full - 0.5) {
    ctx.fillText(line, x, y);
    return;
  }
  const pen = Math.max(0, shown);
  const slant = size * 0.28;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(x - size, y - size);
  ctx.lineTo(x + pen + size * 0.08, y - size * 0.42);
  ctx.lineTo(x + pen - slant, y + size * 0.72);
  ctx.lineTo(x - size, y + size);
  ctx.closePath();
  ctx.clip();
  ctx.fillText(line, x, y);
  ctx.restore();
  drawNib(ctx, x + pen, y, size);
}

function drawTitle(ctx: CanvasRenderingContext2D, width: number, height: number, elapsed: number) {
  const { family, size, lineH } = titleFont(width);
  ctx.save();
  ctx.font = `400 ${size}px ${family}`;
  ctx.fillStyle = "#ffffff";
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";

  const widths = LINES.map((line) => ctx.measureText(line).width);
  const totalWidth = widths.reduce((sum, w) => sum + w, 0);
  if (totalWidth < 1) {
    ctx.restore();
    return;
  }

  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduce && elapsed < WRITE_START) {
    ctx.restore();
    return;
  }
  const budget = Math.max(400, WRITE_END - WRITE_START - LIFT_MS * (LINES.length - 1));
  const speed = totalWidth / budget;
  const writingMs = reduce || elapsed >= WRITE_END ? budget + LIFT_MS * LINES.length : Math.max(0, elapsed - WRITE_START);
  let timeLeft = writingMs;
  let y = height / 2 - (lineH * (LINES.length - 1)) / 2;

  for (let i = 0; i < LINES.length; i++) {
    const line = LINES[i];
    const lineWidth = widths[i];
    const x = (width - lineWidth) / 2;
    const duration = lineWidth / speed;

    if (timeLeft >= duration) {
      ctx.fillText(line, x, y);
      timeLeft -= duration;
    } else {
      drawWrittenLine(ctx, line, x, y, size, timeLeft * speed);
      ctx.restore();
      return;
    }

    if (i < LINES.length - 1) {
      if (timeLeft < LIFT_MS) {
        ctx.restore();
        return;
      }
      timeLeft -= LIFT_MS;
    }
    y += lineH;
  }

  ctx.restore();
}

export function InkBleedCanvas({ onComplete }: { onComplete?: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const startRef = useRef<number | null>(null);
  const doneRef = useRef(false);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let spots: BleedSpot[] = [];
    let raf = 0;
    startRef.current = null;

    const photo = new Image();
    photo.src = "/images/loading-bg.jpg";

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(rect.width, 1);
      const h = Math.max(rect.height, 1);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (spots.length === 0) spots = createSpots(w, h);
    };

    resize();
    const ro = new ResizeObserver(() => resize());
    ro.observe(canvas);
    window.addEventListener("resize", resize);

    const draw = (time: number) => {
      if (startRef.current === null) startRef.current = time;
      const elapsed = time - startRef.current;
      const bleedElapsed = Math.max(0, elapsed - HOLD_MS);
      const progress = Math.min(1, bleedElapsed / BLEED_MS);
      const { width, height } = canvas.getBoundingClientRect();
      if (width < 1 || height < 1) {
        raf = requestAnimationFrame(draw);
        return;
      }

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = "source-over";

      if (photo.complete && photo.naturalWidth > 0) {
        drawCover(ctx, photo, width, height);
      } else {
        ctx.fillStyle = "#cc5503";
        ctx.fillRect(0, 0, width, height);
      }

      drawTitle(ctx, width, height, elapsed);

      if (bleedElapsed > 0) {
        ctx.globalCompositeOperation = "destination-out";
        for (const spot of spots) {
          if (spot.radius < spot.maxRadius) {
            spot.radius += spot.speed * (0.7 + progress * 0.85);
          }
          drawInkSpread(ctx, spot, time);
        }
        ctx.globalCompositeOperation = "source-over";
      }

      if (progress >= 1 && !doneRef.current) {
        doneRef.current = true;
        onCompleteRef.current?.();
      }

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
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      aria-hidden
    />
  );
}