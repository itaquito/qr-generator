import { describe, expect, it } from 'vitest';

import { format, type WiFiValues } from './format.ts';

const network = (values: Partial<WiFiValues>): WiFiValues => ({
  ssid: 'Home',
  password: 'secret',
  encryption: 'WPA',
  hidden: false,
  ...values,
});

describe('wifi format', () => {
  it('needs a network name', () => {
    expect(format(network({ ssid: '' }))).toBe('');
    expect(format(network({ ssid: '', encryption: 'nopass' }))).toBe('');
  });

  it('needs a password for secured networks', () => {
    expect(format(network({ password: '' }))).toBe('');
    expect(format(network({ password: '', encryption: 'WEP' }))).toBe('');
  });

  it.each(['WPA', 'WEP'] as const)('builds a %s payload', (encryption) => {
    expect(format(network({ encryption }))).toBe(
      `WIFI:T:${encryption};S:Home;P:secret;;`
    );
  });

  it('leaves the password out of open networks', () => {
    expect(format(network({ encryption: 'nopass' }))).toBe(
      'WIFI:T:nopass;S:Home;;'
    );
    expect(format(network({ encryption: 'nopass', password: '' }))).toBe(
      'WIFI:T:nopass;S:Home;;'
    );
  });

  it('marks hidden networks', () => {
    expect(format(network({ hidden: true }))).toBe(
      'WIFI:T:WPA;S:Home;P:secret;H:true;;'
    );
    expect(format(network({ hidden: true, encryption: 'nopass' }))).toBe(
      'WIFI:T:nopass;S:Home;H:true;;'
    );
  });

  it('escapes special characters in the name and password', () => {
    expect(format(network({ ssid: 'My;Net, "5G"', password: 'a:b\\c' }))).toBe(
      'WIFI:T:WPA;S:My\\;Net\\, \\"5G\\";P:a\\:b\\\\c;;'
    );
  });

  it('keeps other characters as they are', () => {
    expect(format(network({ ssid: 'Café 🎉', password: 'p@ss w0rd!' }))).toBe(
      'WIFI:T:WPA;S:Café 🎉;P:p@ss w0rd!;;'
    );
  });
});
