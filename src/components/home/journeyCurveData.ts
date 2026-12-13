export type CurvePoint = { x: number; y: number };

export const FIGMA_CURVE_VIEWBOX = {
  width: 782,
  height: 3052,
} as const;

// Monotonic-y curve samples reconstructed in top-to-bottom order from `Line vector.svg`.
export const FIGMA_CURVE_POINTS: readonly CurvePoint[] = [
  { x: 213.8, y: 0.9 },
  { x: 281.4, y: 28.3 },
  { x: 348.1, y: 64.5 },
  { x: 406.1, y: 114.8 },
  { x: 436.6, y: 183.7 },
  { x: 426.2, y: 259 },
  { x: 393.4, y: 328.3 },
  { x: 353.9, y: 394.1 },
  { x: 316.3, y: 461 },
  { x: 290.4, y: 532.9 },
  { x: 293.4, y: 608.6 },
  { x: 332.9, y: 673.3 },
  { x: 392.1, y: 721.5 },
  { x: 459.5, y: 758.9 },
  { x: 527.9, y: 792.7 },
  { x: 593.5, y: 829.4 },
  { x: 656.6, y: 871.1 },
  { x: 714.1, y: 919.8 },
  { x: 760.2, y: 979.4 },
  { x: 780.9, y: 1051.3 },
  { x: 765.6, y: 1124.5 },
  { x: 726, y: 1188.5 },
  { x: 675.1, y: 1244.3 },
  { x: 618.6, y: 1294.5 },
  { x: 559.2, y: 1341 },
  { x: 497.8, y: 1385 },
  { x: 435, y: 1427.4 },
  { x: 371.8, y: 1468.3 },
  { x: 307.7, y: 1508.5 },
  { x: 243.6, y: 1549.7 },
  { x: 181.9, y: 1593.1 },
  { x: 122.7, y: 1640.5 },
  { x: 68.8, y: 1693.4 },
  { x: 24.5, y: 1754.8 },
  { x: 1.6, y: 1826.3 },
  { x: 12.8, y: 1900.3 },
  { x: 51.3, y: 1965.2 },
  { x: 102.8, y: 2020.6 },
  { x: 160.5, y: 2069.8 },
  { x: 221.2, y: 2115.1 },
  { x: 283.5, y: 2157.7 },
  { x: 347.1, y: 2198.8 },
  { x: 411.4, y: 2238.9 },
  { x: 476.4, y: 2278.7 },
  { x: 539.6, y: 2319.7 },
  { x: 600.4, y: 2364.4 },
  { x: 656.8, y: 2414.4 },
  { x: 705, y: 2471.8 },
  { x: 736.9, y: 2539.8 },
  { x: 739.1, y: 2614.4 },
  { x: 711.5, y: 2684.1 },
  { x: 667.3, y: 2745.2 },
  { x: 615.4, y: 2799.7 },
  { x: 559.5, y: 2850.3 },
  { x: 501.5, y: 2898.4 },
  { x: 442.3, y: 2945.1 },
  { x: 382.4, y: 2991.1 },
  { x: 303.8, y: 3050.9 },
];

/** Interpolates the curve's Figma X coordinate at any Figma Y value. */
export function sampleFigmaCurveX(figmaY: number): number {
  const pts = FIGMA_CURVE_POINTS;
  if (figmaY <= pts[0].y) return pts[0].x;
  const last = pts[pts.length - 1];
  if (figmaY >= last.y) return last.x;

  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (figmaY >= a.y && figmaY <= b.y) {
      const span = b.y - a.y || 1;
      const t = (figmaY - a.y) / span;
      return a.x + (b.x - a.x) * t;
    }
  }
  return last.x;
}
