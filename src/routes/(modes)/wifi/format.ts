/** Escapes characters with special meaning in WIFI fields. */
const escapeWiFi = (value: string) => value.replace(/[\\;,:"]/g, '\\$&');

export type WiFiEncryption = 'nopass' | 'WPA' | 'WEP';

export interface WiFiValues {
  ssid: string;
  password: string;
  encryption: WiFiEncryption;
  hidden: boolean;
}

/** Builds a WIFI payload, or an empty string if required fields are missing. */
export function format({ ssid, password, encryption, hidden }: WiFiValues) {
  const needsPassword = encryption !== 'nopass';
  if (ssid === '' || (needsPassword && password === '')) return '';

  let payload = `WIFI:T:${encryption};S:${escapeWiFi(ssid)};`;
  if (needsPassword) payload += `P:${escapeWiFi(password)};`;
  if (hidden) payload += 'H:true;';

  return `${payload};`;
}
