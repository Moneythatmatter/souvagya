const NOISE_W = 160;
const NOISE_H = 96;

// Deterministic hash grid for smooth, allocation-free 2D value noise.
const HASH_SIZE = 256;
const HASH_MASK = HASH_SIZE - 1;
const NOISE_TABLE = new Float32Array(HASH_SIZE * HASH_SIZE);
for (let y = 0; y < HASH_SIZE; y++) {
  for (let x = 0; x < HASH_SIZE; x++) {
    const h = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
    NOISE_TABLE[y * HASH_SIZE + x] = h - Math.floor(h);
  }
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

function valueNoise2D(x: number, y: number): number {
  const xi = Math.floor(x);
  const yi = Math.floor(y);
  const xf = x - xi;
  const yf = y - yi;

  const u = xf * xf * (3 - 2 * xf);
  const v = yf * yf * (3 - 2 * yf);

  const x0 = xi & HASH_MASK;
  const x1 = (xi + 1) & HASH_MASK;
  const y0 = (yi & HASH_MASK) * HASH_SIZE;
  const y1 = ((yi + 1) & HASH_MASK) * HASH_SIZE;

  const a = NOISE_TABLE[y0 + x0];
  const b = NOISE_TABLE[y0 + x1];
  const c = NOISE_TABLE[y1 + x0];
  const d = NOISE_TABLE[y1 + x1];

  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

function fbm(x: number, y: number): number {
  let sum = 0;
  let amp = 0.55;
  let freq = 1;
  let norm = 0;
  for (let o = 0; o < 4; o++) {
    sum += amp * valueNoise2D(x * freq, y * freq);
    norm += amp;
    amp *= 0.5;
    freq *= 2.05;
  }
  return sum / norm;
}

export type InkBufferState = {
  offscreen: HTMLCanvasElement;
  offCtx: CanvasRenderingContext2D;
  imageData: ImageData;
};

export function createInkBuffer(): InkBufferState | null {
  const offscreen = document.createElement("canvas");
  offscreen.width = NOISE_W;
  offscreen.height = NOISE_H;
  const offCtx = offscreen.getContext("2d");
  if (!offCtx) return null;
  return {
    offscreen,
    offCtx,
    imageData: offCtx.createImageData(NOISE_W, NOISE_H),
  };
}

/**
 * Renders billowing cloud-like orange ink rising from the bottom-center using
 * multi-octave 2D noise, denser/darker in the central core and wispier outward.
 */
export function renderOrangeInkClouds(params: {
  ctx2d: CanvasRenderingContext2D;
  buffer: InkBufferState;
  w: number;
  h: number;
  inkProgress: number;
  timeMs: number;
}) {
  const { ctx2d, buffer, w, h, inkProgress, timeMs } = params;
  const inkP = clamp01(inkProgress);

  ctx2d.clearRect(0, 0, w, h);
  if (inkP <= 0.004) return;

  const { offscreen, offCtx, imageData } = buffer;
  const data = imageData.data;
  const driftX = timeMs * 0.00018;
  const driftY = timeMs * 0.00024;

  // Dome height boost tapers away from horizontal center so clouds surge higher & denser centrally.
  const baseLevel = 1.1 - inkP * 1.66;

  let idx = 0;
  for (let iy = 0; iy < NOISE_H; iy++) {
    const ny = iy / (NOISE_H - 1);

    for (let ix = 0; ix < NOISE_W; ix++) {
      const nx = ix / (NOISE_W - 1);

      const dxCenter = (nx - 0.5) * 1.75;
      const centerWeight = Math.max(0, 1 - dxCenter * dxCenter);

      const largeCloud = fbm(nx * 3.8 + driftX, ny * 2.8 + driftY);
      const fineTuft = fbm(nx * 9.5 - driftX * 1.3, ny * 7.2 + driftY * 1.1);

      const domeLift = 0.24 * centerWeight * (1 - inkP * 0.55);
      const ridgeY =
        baseLevel -
        domeLift +
        (largeCloud - 0.5) * 0.36 +
        (fineTuft - 0.5) * 0.16;

      // Positive d = inside ink cloud; negative d = outer wispy fringe
      const d = ny - ridgeY;
      const cloudMask = smoothstep(-0.24, 0.13, d + (fineTuft - 0.5) * 0.15);

      // Denser opacity toward central parts, softer misty falloff away from center
      const spatialOpacity = Math.min(1, 0.58 + 0.42 * centerWeight + 0.42 * inkP);
      const finalBoost = smoothstep(0.86, 1.0, inkP);
      const alpha = clamp01(
        Math.max(cloudMask * spatialOpacity, finalBoost),
      );

      // Deep saturated orange core fading to warm misty terracotta at wispy outer edges
      const coreDepth = smoothstep(-0.04, 0.34, d + centerWeight * 0.06);
      const mistWeight = clamp01(1 - coreDepth);

      const r = Math.round(164 + mistWeight * 68); // #a43800 core -> #e87226 outer mist
      const g = Math.round(58 + mistWeight * 56);
      const b = Math.round(2 + mistWeight * 34);

      data[idx] = r;
      data[idx + 1] = g;
      data[idx + 2] = b;
      data[idx + 3] = Math.round(alpha * 255);
      idx += 4;
    }
  }

  offCtx.putImageData(imageData, 0, 0);

  ctx2d.imageSmoothingEnabled = true;
  ctx2d.imageSmoothingQuality = "high";
  ctx2d.drawImage(offscreen, 0, 0, w, h);
}
