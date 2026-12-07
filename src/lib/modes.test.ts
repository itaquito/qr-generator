import { describe, expect, it } from 'vitest';

import { findMode, type ModeConfig, MODES } from './modes.ts';

// Every mode page and route config on disk, so new modes are checked without
// having to update this test. The parentheses of the `(modes)` group are
// escaped because globs treat them as a pattern group.
const pages = Object.keys(
  import.meta.glob('../routes/\\(modes\\)/*/+page.svelte')
);
const routes = import.meta.glob<ModeConfig>(
  '../routes/\\(modes\\)/*/route.ts',
  {
    eager: true,
    import: 'default',
  }
);

/** `../routes/(modes)/wifi/route.ts` → `wifi`. */
const folderOf = (path: string) => path.split('/').at(-2)!;

/**
 * The path a mode folder is served at: `wifi` → `/wifi`, and an optional
 * segment with a matcher, `[[mode=url]]`, → `/url`.
 */
const pathOf = (folder: string) =>
  `/${folder.match(/^\[\[\w+=(\w+)\]\]$/)?.[1] ?? folder}`;

describe('MODES', () => {
  it('finds the mode folders', () => {
    // Guards the checks below against the globs silently matching nothing.
    expect(pages.length).toBeGreaterThan(0);
  });

  it.each(pages.map(folderOf))('has a route.ts for the %s page', (folder) => {
    expect(Object.keys(routes).map(folderOf)).toContain(folder);
  });

  it.each(Object.entries(routes).map(([path, mode]) => [folderOf(path), mode]))(
    'registers the %s mode',
    (_, mode) => {
      expect(MODES).toContain(mode);
    }
  );

  it.each(Object.entries(routes).map(([path, mode]) => [folderOf(path), mode]))(
    'serves the %s mode at its folder path',
    (folder, mode) => {
      expect(mode.href).toBe(pathOf(folder));
    }
  );

  it('lists each mode once', () => {
    expect(new Set(MODES).size).toBe(MODES.length);
  });

  it('uses every path and alias only once', () => {
    const paths = MODES.flatMap((mode) => [mode.href, ...(mode.aliases ?? [])]);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it('starts with the URL mode, which is also the home page', () => {
    expect(MODES[0].href).toBe('/url');
    expect(MODES[0].aliases).toContain('/');
  });

  it.each(MODES.map((mode) => [mode.name, mode]))(
    'describes the %s mode',
    (_, mode) => {
      expect(mode.name.trim()).not.toBe('');
      expect(mode.description.trim()).not.toBe('');
      expect(mode.icon).toBeDefined();
    }
  );
});

describe('findMode', () => {
  it.each(MODES.map((mode) => [mode.href, mode]))(
    'finds the mode at %s',
    (href, mode) => {
      expect(findMode(href)).toBe(mode);
    }
  );

  it('finds a mode by its alias', () => {
    expect(findMode('/')?.href).toBe('/url');
  });

  it.each(['/unknown', '/wifi/', '/WiFi', '', 'wifi', '/url/extra'])(
    'finds nothing at %j',
    (pathname) => {
      expect(findMode(pathname)).toBeUndefined();
    }
  );
});
