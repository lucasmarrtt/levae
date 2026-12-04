export type Pt = readonly [number, number];

export function along(
  pts: readonly Pt[],
  t: number
): { x: number; y: number; a: number } {
  if (pts.length === 0) {
    return { x: 0, y: 0, a: 0 };
  }

  if (pts.length === 1) {
    return { x: pts[0][0], y: pts[0][1], a: 0 };
  }

  const seg: number[] = [];
  let tot = 0;

  for (let i = 1; i < pts.length; i++) {
    const l = Math.hypot(
      pts[i][0] - pts[i - 1][0],
      pts[i][1] - pts[i - 1][1]
    );

    seg.push(l);
    tot += l;
  }

  if (tot === 0) {
    return { x: pts[0][0], y: pts[0][1], a: 0 };
  }

  let d = Math.max(0, Math.min(1, t)) * tot;

  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const f = seg[i] > 0 ? Math.min(1, d / seg[i]) : 0;

      const a = pts[i];
      const b = pts[i + 1];

      return {
        x: a[0] + (b[0] - a[0]) * f,
        y: a[1] + (b[1] - a[1]) * f,
        a:
          (Math.atan2(
            b[0] - a[0],
            -(b[1] - a[1])
          ) *
            180) /
          Math.PI,
      };
    }

    d -= seg[i];
  }

  const last = pts[pts.length - 1];

  return {
    x: last[0],
    y: last[1],
    a: 0,
  };
}

/** Total length of a polyline. */
export function pathLength(pts: readonly Pt[]): number {
  let tot = 0;

  for (let i = 1; i < pts.length; i++) {
    tot += Math.hypot(
      pts[i][0] - pts[i - 1][0],
      pts[i][1] - pts[i - 1][1]
    );
  }

  return tot;
}

/** Polyline -> SVG path 'd'. */
export const toPathD = (pts: readonly Pt[]): string =>
  pts
    .map((p, i) => (i ? 'L' : 'M') + p[0] + ' ' + p[1])
    .join(' ');