import { onDestroy } from 'svelte';

export type ErrorCorrectionLevel = 'low' | 'medium' | 'quartile' | 'high';

export interface QRParameters {
  errorCorrectionLevel: ErrorCorrectionLevel;
  lightColor: string;
  darkColor: string;
  /** Pixels per QR module. */
  scale: number;
  /** Quiet zone around the code, in modules. */
  margin: number;
}

/**
 * Shared generator state. The site is fully prerendered with no per-user
 * server rendering, so a module-level singleton is safe here.
 */
class QRState {
  /** The encoded payload. An empty string means "nothing to render yet". */
  content = $state('');

  parameters = $state<QRParameters>({
    errorCorrectionLevel: 'low',
    lightColor: '#ffffff',
    darkColor: '#000000',
    scale: 4,
    margin: 4,
  });
}

export const qr = new QRState();

/**
 * Keeps `qr.content` in sync with a mode's form, and clears it when the mode's
 * page is left. Must be called during component initialisation.
 */
export function syncContent(getContent: () => string) {
  $effect(() => {
    qr.content = getContent();
  });

  onDestroy(() => {
    qr.content = '';
  });
}
