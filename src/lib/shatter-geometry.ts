/**
 * Glass-shatter geometry.
 *
 * Real glass breaks radially: cracks run outward from the point of impact and are crossed by a few
 * concentric fractures. This builds that pattern as a polar mesh around the click point, splits some
 * cells into triangles for irregularity, and clips every piece to the viewport. The pieces tile the
 * viewport exactly (no gaps, no overlaps), which is what lets a snapshot of the page be cut into shards
 * and put back together seamlessly before it falls away.
 */
export type Pt = [number, number];

export interface Shard {
  poly: Pt[];
  cx: number;
  cy: number;
  area: number;
  /** distance from the impact point to the shard's centre, 0 → 1 (1 = farthest shard) */
  reach: number;
  bbox: [number, number, number, number];
}

/** Small seeded RNG so the pattern is reproducible in tests. */
export function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function polygonArea(p: Pt[]): number {
  let s = 0;
  for (let i = 0; i < p.length; i++) {
    const [x1, y1] = p[i]!;
    const [x2, y2] = p[(i + 1) % p.length]!;
    s += x1 * y2 - x2 * y1;
  }
  return Math.abs(s) / 2;
}

/** Sutherland–Hodgman clip of a polygon to the rectangle [0,w]×[0,h]. */
export function clipToRect(poly: Pt[], w: number, h: number): Pt[] {
  const edges: Array<{ inside: (p: Pt) => boolean; cut: (a: Pt, b: Pt) => Pt }> = [
    {
      inside: (p) => p[0] >= 0,
      cut: (a, b) => [0, a[1] + ((b[1] - a[1]) * (0 - a[0])) / (b[0] - a[0])],
    },
    {
      inside: (p) => p[0] <= w,
      cut: (a, b) => [w, a[1] + ((b[1] - a[1]) * (w - a[0])) / (b[0] - a[0])],
    },
    {
      inside: (p) => p[1] >= 0,
      cut: (a, b) => [a[0] + ((b[0] - a[0]) * (0 - a[1])) / (b[1] - a[1]), 0],
    },
    {
      inside: (p) => p[1] <= h,
      cut: (a, b) => [a[0] + ((b[0] - a[0]) * (h - a[1])) / (b[1] - a[1]), h],
    },
  ];
  let out = poly;
  for (const e of edges) {
    const input = out;
    out = [];
    if (!input.length) break;
    let prev = input[input.length - 1]!;
    for (const cur of input) {
      const curIn = e.inside(cur);
      const prevIn = e.inside(prev);
      if (curIn) {
        if (!prevIn) out.push(e.cut(prev, cur));
        out.push(cur);
      } else if (prevIn) {
        out.push(e.cut(prev, cur));
      }
      prev = cur;
    }
  }
  return out;
}

export function buildShards(
  w: number,
  h: number,
  ix: number,
  iy: number,
  opts: { rings?: number; spokes?: number; seed?: number } = {},
): Shard[] {
  const rings = opts.rings ?? 5;
  const spokes = opts.spokes ?? 13;
  const rnd = mulberry32(opts.seed ?? 1337);

  // impact point kept inside the viewport
  ix = Math.min(Math.max(ix, 0), w);
  iy = Math.min(Math.max(iy, 0), h);

  const corners: Pt[] = [
    [0, 0],
    [w, 0],
    [0, h],
    [w, h],
  ];
  const maxR = Math.max(...corners.map(([x, y]) => Math.hypot(x - ix, y - iy))) * 1.08 + 2;

  // radii grow faster than linearly: many small shards near the impact, bigger ones at the edges
  const radii: number[] = [0];
  for (let k = 1; k <= rings; k++) {
    const base = maxR * Math.pow(k / rings, 1.55);
    const jitter = k === rings ? 0 : (rnd() - 0.5) * (maxR / rings) * 0.28;
    radii.push(Math.max(base + jitter, radii[k - 1]! + 6));
  }
  // base spoke angles (cracks) with irregular spacing
  const base: number[] = [];
  let acc = rnd() * Math.PI * 2;
  const raw = Array.from({ length: spokes }, () => 0.6 + rnd() * 0.8);
  const rawSum = raw.reduce((a, b) => a + b, 0);
  for (let j = 0; j < spokes; j++) {
    base.push(acc);
    acc += (raw[j]! / rawSum) * Math.PI * 2;
  }
  // each ring wobbles slightly so cracks are not perfectly straight. The wobble depends only on the
  // (ring, spoke) pair — and wraps with the spoke — so neighbouring cells always share identical corners.
  const WOBBLE = 0.12;
  const wobble = (k: number, jj: number) => {
    const x = Math.sin(k * 12.9898 + jj * 78.233) * 43758.5453;
    return (x - Math.floor(x) - 0.5) * WOBBLE;
  };
  const point = (k: number, j: number): Pt => {
    if (k === 0) return [ix, iy];
    const jj = j % spokes;
    const a = base[jj]! + wobble(k, jj);
    return [ix + Math.cos(a) * radii[k]!, iy + Math.sin(a) * radii[k]!];
  };

  // The outer ring is a polygon, not a circle: push it out until even the widest gap between two cracks
  // still covers every corner of the viewport.
  let widest = 0;
  for (let j = 0; j < spokes; j++) {
    const next = j === spokes - 1 ? base[0]! + Math.PI * 2 : base[j + 1]!;
    widest = Math.max(widest, next - base[j]!);
  }
  widest += WOBBLE;
  radii[rings] = maxR / Math.cos(Math.min(widest / 2, 1.25));

  const cells: Pt[][] = [];
  for (let k = 0; k < rings; k++) {
    for (let j = 0; j < spokes; j++) {
      const a = point(k, j);
      const b = point(k, j + 1);
      const c = point(k + 1, j + 1);
      const d = point(k + 1, j);
      if (k === 0) {
        cells.push([[ix, iy], d, c]);
      } else if (rnd() < 0.45) {
        // split the quad along a diagonal for a more shattered look
        if (rnd() < 0.5) cells.push([a, b, c], [a, c, d]);
        else cells.push([a, b, d], [b, c, d]);
      } else {
        cells.push([a, b, c, d]);
      }
    }
  }

  const shards: Shard[] = [];
  let farthest = 1;
  for (const cell of cells) {
    const poly = clipToRect(cell, w, h);
    if (poly.length < 3) continue;
    const area = polygonArea(poly);
    if (area < 1) continue;
    let cx = 0,
      cy = 0;
    for (const [x, y] of poly) {
      cx += x;
      cy += y;
    }
    cx /= poly.length;
    cy /= poly.length;
    const xs = poly.map((p) => p[0]);
    const ys = poly.map((p) => p[1]);
    const reach = Math.hypot(cx - ix, cy - iy);
    farthest = Math.max(farthest, reach);
    shards.push({
      poly,
      cx,
      cy,
      area,
      reach,
      bbox: [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)],
    });
  }
  for (const s of shards) s.reach = s.reach / farthest;
  return shards;
}
