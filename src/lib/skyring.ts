/** Where each graha's marker sits on the ring: its true angle, stepped inward when two are close. */
export interface Mark { a: number; inner: boolean }

const gap = (from: number, to: number) => (to - from + 360) % 360;

export function placeMarks(lons: number[]): Mark[] {
  const order = lons.map((_, i) => i).sort((x, y) => lons[x] - lons[y]);
  // Start just after the widest empty stretch, so a cluster is never split at 0°.
  let start = 0, widest = -1;
  order.forEach((i, k) => {
    const space = gap(lons[order[(k + order.length - 1) % order.length]], lons[i]);
    if (space > widest) { widest = space; start = k; }
  });
  const marks: Mark[] = new Array(lons.length);
  // Angles are counted from the starting marker, so they only ever increase.
  const zero = lons[order[start]] ?? 0;
  const last = [-360, -360];
  for (let k = 0; k < order.length; k++) {
    const i = order[(start + k) % order.length];
    let at = gap(zero, lons[i]);
    // Outer lane if clear, else inner; if both are taken, nudge along the outer one.
    const lane = at - last[0] >= 13 ? 0 : at - last[1] >= 15 ? 1 : 0;
    if (lane === 0) at = Math.max(at, last[0] + 13);
    last[lane] = at;
    marks[i] = { a: (zero + at) % 360, inner: lane === 1 };
  }
  return marks;
}
