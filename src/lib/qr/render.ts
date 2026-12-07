import type { QRCodeRenderersOptions } from 'qrcode';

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

export async function renderToSVG(content: string, parameters: QRParameters) {
  const QR = await loadQRCode();
  return QR.toString(content, { ...toOptions(parameters), type: 'svg' });
}
