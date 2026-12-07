import type { QRCodeRenderersOptions } from 'qrcode';

import { outlinePath } from './outline.ts';
import type { QRParameters } from './state.svelte.ts';

type QRCodeModule = typeof import('qrcode');

let qrcode: Promise<QRCodeModule> | undefined;

/**
 * Lazily loads the `qrcode` library so it stays off the critical rendering
 * path. Calling it early (e.g. when idle) warms it up; later calls reuse the
 * same promise.
 */
export function loadQRCode(): Promise<QRCodeModule> {
  // `qrcode` is CommonJS, so depending on interop the API is on `default`.
  qrcode ??= import('qrcode').then(
    (mod) => (mod as QRCodeModule & { default?: QRCodeModule }).default ?? mod
  );
  return qrcode;
}

function toOptions(parameters: QRParameters): QRCodeRenderersOptions {
  return {
    errorCorrectionLevel: parameters.errorCorrectionLevel,
    scale: parameters.scale,
    margin: parameters.margin,
    color: {
      dark: parameters.darkColor,
      light: parameters.lightColor,
    },
  };
}

export async function renderToCanvas(
  canvas: HTMLCanvasElement,
  content: string,
  parameters: QRParameters
) {
  const QR = await loadQRCode();
  await QR.toCanvas(canvas, content, toOptions(parameters));
}

/**
 * Splits a #rgb, #rgba, #rrggbb or #rrggbbaa color into an SVG paint attribute
 * plus an `-opacity` attribute when it is translucent, since many vector tools
 * (e.g. laser cutter software) don't understand 8-digit hex colors.
 */
function paint(attribute: 'fill', color: string) {
  let hex = color.slice(1);
  if (hex.length <= 4) hex = [...hex].map((c) => c + c).join('');

  const alpha = hex.length === 8 ? parseInt(hex.slice(6), 16) / 255 : 1;
  const base = `${attribute}="#${hex.slice(0, 6)}"`;

  return {
    visible: alpha > 0,
    attributes:
      alpha < 1 ? `${base} ${attribute}-opacity="${+alpha.toFixed(2)}"` : base,
  };
}

/**
 * Renders the QR code as an SVG where the dark modules are filled, closed
 * outlines (see `outlinePath`). The `qrcode` library's SVG renderer instead
 * draws rows of modules as stroked lines, which laser cutters and other CAM
 * software treat as a single line to cut rather than a shape.
 */
export async function renderToSVG(content: string, parameters: QRParameters) {
  const QR = await loadQRCode();
  const { modules } = QR.create(content, {
    errorCorrectionLevel: parameters.errorCorrectionLevel,
  });

  const { margin } = parameters;
  const total = modules.size + margin * 2;
  const outlines = outlinePath(
    modules.size,
    (row, col) => !!modules.get(row, col),
    margin
  );

  const light = paint('fill', parameters.lightColor);
  const dark = paint('fill', parameters.darkColor);

  const background = light.visible
    ? `<path ${light.attributes} d="M0 0h${total}v${total}H0z"/>`
    : '';

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${total} ${total}" shape-rendering="crispEdges">` +
    background +
    `<path ${dark.attributes} d="${outlines}"/>` +
    '</svg>\n'
  );
}
