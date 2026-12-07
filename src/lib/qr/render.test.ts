import QR from 'qrcode';
import { describe, expect, it } from 'vitest';

import { outlinePath } from './outline.ts';
import { renderToSVG } from './render.ts';
import type { QRParameters } from './state.svelte.ts';

const defaults: QRParameters = {
  errorCorrectionLevel: 'medium',
  lightColor: '#ffffff',
  darkColor: '#000000',
  scale: 4,
  margin: 4,
};

function render(parameters: Partial<QRParameters> = {}) {
  return renderToSVG('https://example.com', { ...defaults, ...parameters });
}

/** The `<path>` elements of an SVG, as attribute maps. */
function paths(svg: string) {
  return [...svg.matchAll(/<path ([^>]*)\/>/g)].map(([, attributes]) =>
    Object.fromEntries(
      [...attributes.matchAll(/([\w-]+)="([^"]*)"/g)].map(([, k, v]) => [k, v])
    )
  );
}

describe('renderToSVG', () => {
  it('draws the modules as filled outlines, without strokes', async () => {
    const svg = await render({ errorCorrectionLevel: 'high', margin: 2 });
    const { modules } = QR.create('https://example.com', {
      errorCorrectionLevel: 'high',
    });

    expect(svg).not.toContain('stroke');
    expect(paths(svg)[1].d).toBe(
      outlinePath(modules.size, (row, col) => !!modules.get(row, col), 2)
    );
  });

  it('sizes the viewBox to the code plus its margin on each side', async () => {
    // "https://example.com" at medium error correction is a 25×25 version 2 code.
    expect(await render({ margin: 4 })).toContain('viewBox="0 0 33 33"');
    expect(await render({ margin: 0 })).toContain('viewBox="0 0 25 25"');
  });

  it('fills the background and the modules with the chosen colors', async () => {
    const [background, modules] = paths(
      await render({ lightColor: '#fafafa', darkColor: '#123456' })
    );

    expect(background).toEqual({ fill: '#fafafa', d: 'M0 0h33v33H0z' });
    expect(modules.fill).toBe('#123456');
    expect(modules).not.toHaveProperty('fill-opacity');
  });

  it('expands short hex colors', async () => {
    const [background, modules] = paths(
      await render({ lightColor: '#fe0', darkColor: '#123' })
    );

    expect(background.fill).toBe('#ffee00');
    expect(modules.fill).toBe('#112233');
  });

  it('writes translucent colors as a 6-digit hex plus an opacity', async () => {
    const [background, modules] = paths(
      await render({ lightColor: '#ffffff80', darkColor: '#0008' })
    );

    expect(background).toMatchObject({
      fill: '#ffffff',
      'fill-opacity': '0.5',
    });
    expect(modules).toMatchObject({ fill: '#000000', 'fill-opacity': '0.53' });
  });

  it('omits the background when the light color is fully transparent', async () => {
    const svg = await render({ lightColor: '#ffffff00' });

    expect(paths(svg)).toHaveLength(1);
    expect(paths(svg)[0].fill).toBe('#000000');
  });
});
