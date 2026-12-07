import QR from 'qrcode';
import { describe, expect, it } from 'vitest';

import { outlinePath } from './outline.ts';

type Point = [x: number, y: number];
type Grid = boolean[][];

/** Builds a grid from rows of `X` (dark) and `.` (light). */
function grid(...rows: string[]): Grid {
  return rows.map((row) => [...row].map((cell) => cell === 'X'));
}

function trace(cells: Grid, margin = 0) {
  return outlinePath(cells.length, (row, col) => cells[row][col], margin);
}

/** Parses `M…H…V…z` path data into polygons, checking its shape as it goes. */
function parsePolygons(data: string): Point[][] {
  return data
    .split('z')
    .filter(Boolean)
    .map((subpath) => {
      const match = subpath.match(/^M(\d+) (\d+)((?:[HV]\d+)*)$/);
      if (!match) throw new Error(`Unexpected subpath: ${subpath}`);

      let x = Number(match[1]);
      let y = Number(match[2]);
      const polygon: Point[] = [[x, y]];
      let previous = '';

      for (const [, command, value] of match[3].matchAll(/([HV])(\d+)/g)) {
        // Two H or two V in a row would mean a redundant collinear point.
        expect(command, `collinear point in ${subpath}`).not.toBe(previous);
        previous = command;
        if (command === 'H') x = Number(value);
        else y = Number(value);
        polygon.push([x, y]);
      }

      // Alternating H/V back to the start needs an even number of corners.
      expect(polygon.length % 2, `odd corner count in ${subpath}`).toBe(0);
      expect(polygon.length).toBeGreaterThanOrEqual(4);
      return polygon;
    });
}

/** Every unit segment of a polygon's outline, as [from, to] points. */
function* unitSegments(polygon: Point[]) {
  for (const [i, [ax, ay]] of polygon.entries()) {
    const [bx, by] = polygon[(i + 1) % polygon.length];
    const dx = Math.sign(bx - ax);
    const dy = Math.sign(by - ay);
    for (let x = ax, y = ay; x !== bx || y !== by; x += dx, y += dy) {
      yield [
        [x, y],
        [x + dx, y + dy],
      ] as const;
    }
  }
}

/**
 * Checks the invariants laser cutter software relies on, and that the outlines
 * fill exactly the dark cells under both SVG fill rules.
 */
function expectValidOutline(cells: Grid, margin = 0) {
  const polygons = parsePolygons(trace(cells, margin));
  const edgeUses = new Map<string, number>();

  for (const polygon of polygons) {
    const visited = new Set<string>();
    for (const [[x, y], [nx, ny]] of unitSegments(polygon)) {
      const point = `${x},${y}`;
      expect(visited.has(point), `polygon touches itself at ${point}`).toBe(
        false
      );
      visited.add(point);

      const edge = [point, `${nx},${ny}`].sort().join('|');
      edgeUses.set(edge, (edgeUses.get(edge) ?? 0) + 1);
    }
  }

  for (const [edge, uses] of edgeUses) {
    expect(uses, `edge ${edge} used more than once`).toBe(1);
  }

  // Cast a ray right from each cell centre and count the vertical edges it
  // crosses: an odd count means filled under `evenodd`, a non-zero signed
  // count means filled under `nonzero`.
  for (const [row, cellsInRow] of cells.entries()) {
    for (const [col, dark] of cellsInRow.entries()) {
      const px = col + margin + 0.5;
      const py = row + margin + 0.5;
      let winding = 0;
      let crossings = 0;

      for (const polygon of polygons) {
        for (const [i, [ax, ay]] of polygon.entries()) {
          const [bx, by] = polygon[(i + 1) % polygon.length];
          if (ax !== bx || ax < px) continue;
          if (py > Math.min(ay, by) && py < Math.max(ay, by)) {
            crossings++;
            winding += by > ay ? 1 : -1;
          }
        }
      }

      expect(winding !== 0, `nonzero fill at ${row},${col}`).toBe(dark);
      expect(crossings % 2 === 1, `evenodd fill at ${row},${col}`).toBe(dark);
    }
  }
}

/** Deterministic pseudo-random numbers, so failures are reproducible. */
function random(seed: number) {
  return () => (seed = (seed * 1103515245 + 12345) % 2 ** 31) / 2 ** 31;
}

describe('outlinePath', () => {
  it('returns no path for an empty grid', () => {
    expect(trace(grid('..', '..'))).toBe('');
  });

  it('outlines a single module as a square', () => {
    expect(trace(grid('X'))).toBe('M0 0H1V1H0z');
  });

  it('merges adjacent modules into one shape with only its corners', () => {
    expect(trace(grid('XXX', 'XXX', '...'))).toBe('M0 0H3V2H0z');
    expect(trace(grid('XX', 'X.'))).toBe('M0 0H2V1H1V2H0z');
  });

  it('offsets the outline by the margin', () => {
    expect(trace(grid('X'), 4)).toBe('M4 4H5V5H4z');
  });

  it('cuts a counter-clockwise hole for enclosed light modules', () => {
    // Clockwise outer square, then the hole going down, right and up.
    expect(trace(grid('XXX', 'X.X', 'XXX'))).toBe('M0 0H3V3H0zM1 1V2H2V1z');
  });

  it('keeps modules that touch only at a corner as separate shapes', () => {
    expect(trace(grid('X.', '.X'))).toBe('M0 0H1V1H0zM1 1H2V2H1z');
    expect(trace(grid('.X', 'X.'))).toBe('M1 0H2V1H1zM0 1H1V2H0z');
  });

  it('splits a shape that touches itself at a corner into simple polygons', () => {
    // A ring whose top-left corner is missing touches itself at (1, 1). It
    // becomes a hole and an outer outline that meet at that point.
    expect(trace(grid('.XXX', 'X..X', 'X..X', 'XXXX'))).toBe(
      'M1 1V3H3V1zM1 0H4V4H0V1H1z'
    );
  });

  it.each([
    ['full', grid('XXXXX', 'XXXXX', 'XXXXX', 'XXXXX', 'XXXXX')],
    ['checkerboard', grid('X.X.X', '.X.X.', 'X.X.X', '.X.X.', 'X.X.X')],
    ['nested rings', grid('XXXXX', 'X...X', 'X.X.X', 'X...X', 'XXXXX')],
    ['diagonal pinches', grid('X.X..', '.X.X.', 'X.XXX', '.X..X', '..XXX')],
  ])('produces valid outlines for a %s grid', (_, cells) => {
    expectValidOutline(cells);
    expectValidOutline(cells, 2);
  });

  it('produces valid outlines for random grids', () => {
    const next = random(42);
    for (let i = 0; i < 2000; i++) {
      const size = 1 + Math.floor(next() * 14);
      const density = next();
      const cells = Array.from({ length: size }, () =>
        Array.from({ length: size }, () => next() < density)
      );
      expectValidOutline(cells, Math.floor(next() * 3));
    }
  });

  it.each([
    ['https://example.com', 'L'],
    ['https://example.com', 'H'],
    ['hello world '.repeat(40), 'H'],
  ] as const)(
    'produces valid outlines for the QR code of %j (%s)',
    (text, level) => {
      const { modules } = QR.create(text, { errorCorrectionLevel: level });
      const cells = Array.from({ length: modules.size }, (_, row) =>
        Array.from(
          { length: modules.size },
          (_, col) => !!modules.get(row, col)
        )
      );
      expectValidOutline(cells, 4);
    }
  );
});
