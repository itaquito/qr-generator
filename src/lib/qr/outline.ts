// Directions, clockwise starting east. In SVG's y-down space, turning "right"
// is +1 and turning "left" is +3 (mod 4).
const DX = [1, 0, -1, 0];
const DY = [0, 1, 0, -1];

/**
 * Traces the outlines of the dark regions of a square grid of modules and
 * returns them as SVG path data, offset by `margin`.
 *
 * Each connected dark region becomes a closed polygon with only its corner
 * points, and light areas enclosed by a region become hole polygons. Outer
 * outlines run clockwise and holes counter-clockwise, so the result renders the
 * same under both the `nonzero` and `evenodd` fill rules.
 *
 * Every edge appears exactly once and every polygon is simple (it never
 * touches itself). Where modules meet only diagonally, the polygons involved
 * touch at that single point but are otherwise separate. This matters for laser
 * cutters and other CAM software, which would otherwise cut shared edges twice,
 * cut between adjacent modules, or choke on self-touching shapes.
 */
export function outlinePath(
  size: number,
  isDark: (row: number, col: number) => boolean,
  margin = 0
): string {
  const dark = (row: number, col: number) =>
    row >= 0 && row < size && col >= 0 && col < size && isDark(row, col);

  // Grid points run 0..size in each axis and are numbered `y * stride + x`.
  // `edges[point * 4 + direction]` marks a boundary edge leaving that point,
  // oriented so the dark side is always on the right.
  const stride = size + 1;
  const edges = new Uint8Array(stride * stride * 4);
  const addEdge = (x: number, y: number, direction: number) => {
    edges[(y * stride + x) * 4 + direction] = 1;
  };

  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      if (!dark(row, col)) continue;
      if (!dark(row - 1, col)) addEdge(col, row, 0); // top, heading east
      if (!dark(row, col + 1)) addEdge(col + 1, row, 1); // right, heading south
      if (!dark(row + 1, col)) addEdge(col + 1, row + 1, 2); // bottom, heading west
      if (!dark(row, col - 1)) addEdge(col, row + 1, 3); // left, heading north
    }
  }

  // At each point, continue along the edge that turns right if possible, then
  // straight, then left. Every point has as many incoming boundary edges as
  // outgoing ones, and preferring right turns pairs them up so that where two
  // dark modules touch only at a corner, each outline turns back around its
  // own module instead of crossing over.
  const next = (point: number, heading: number) => {
    for (const turn of [1, 0, 3]) {
      const direction = (heading + turn) % 4;
      if (edges[point * 4 + direction]) return direction;
    }
    throw new Error('Unreachable: dangling outline edge');
  };

  let path = '';

  for (let start = 0; start < edges.length; start++) {
    if (edges[start] !== 1) continue;

    // Walk the outline until the walk would take the starting edge again,
    // collecting every grid point along the way.
    const startPoint = start >> 2;
    const startDirection = start & 3;
    const points: number[] = [];
    let point = startPoint;
    let heading = startDirection;

    do {
      points.push(point);
      edges[point * 4 + heading] = 2; // Visited.
      point += DY[heading] * stride + DX[heading];
      heading = next(point, heading);
    } while (point !== startPoint || heading !== startDirection);

    for (const loop of splitAtRepeats(points)) {
      path += toPathData(loop, stride, margin);
    }
  }

  return path;
}

/**
 * Splits a closed walk that passes through some points more than once (where a
 * region touches itself diagonally) into closed walks that don't. Each piece
 * keeps its direction, so the fill is unchanged.
 */
function splitAtRepeats(points: number[]): number[][] {
  const loops: number[][] = [];
  const stack: number[] = [];
  const index = new Map<number, number>();

  for (const point of points) {
    const seen = index.get(point);
    if (seen !== undefined) {
      // Everything since the last visit to this point forms a closed loop.
      const loop = stack.splice(seen);
      for (const p of loop) index.delete(p);
      loops.push(loop);
    }
    index.set(point, stack.length);
    stack.push(point);
  }

  loops.push(stack);
  return loops;
}

/** Converts a simple closed walk of grid points to `M…H…V…z` path data. */
function toPathData(points: number[], stride: number, margin: number) {
  const n = points.length;
  const horizontal = (from: number, to: number) =>
    Math.abs(points[to] - points[from]) === 1;

  // Keep only the points where the walk turns.
  const corners = points.filter(
    (_, i) => horizontal((i + n - 1) % n, i) !== horizontal(i, (i + 1) % n)
  );

  let data = '';
  let previousY = -1;
  for (const [i, corner] of corners.entries()) {
    const x = (corner % stride) + margin;
    const y = Math.floor(corner / stride) + margin;
    if (i === 0) data += `M${x} ${y}`;
    else data += y === previousY ? `H${x}` : `V${y}`;
    previousY = y;
  }

  return data + 'z';
}
