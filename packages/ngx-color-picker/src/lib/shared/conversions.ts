import { HsvColor, RgbColor } from './color';

export function cleanHexString(hexString: string): string {
  const hex = hexString.replace(/^#/, '').toLowerCase();

  if (hex.length === 3) {
    let fullStr = '';
    for (let i = 0; i < hex.length; i++) {
      fullStr += `${hex[i]}${hex[i]}`;
    }
    return fullStr;
  }

  return hex;
}

export function hexToRgb(hexString: string): RgbColor {
  const hex = cleanHexString(hexString);

  const r = parseInt(hex.slice(0, 2), 16),
    g = parseInt(hex.slice(2, 4), 16),
    b = parseInt(hex.slice(4, 6), 16);

  if (
    isNaN(r) ||
    isNaN(g) ||
    isNaN(b) ||
    r < 0 ||
    g < 0 ||
    b < 0 ||
    r > 255 ||
    b > 255 ||
    g > 255
  ) {
    throw new Error('Invalid hex string');
  }

  return {
    r,
    g,
    b,
  };
}

export function rgbToHSV(rgb: RgbColor): HsvColor {
  let { r, g, b } = rgb;

  r /= 255;
  g /= 255;
  b /= 255;

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const d = max - min;

  let h = 0;
  let s = 0;
  const v = max;

  // Hue
  if (d !== 0) {
    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }
    h /= 6;
  }

  // Saturation
  s = max === 0 ? 0 : d / max;

  return {
    h: Math.round(h * 360),
    s: Math.round(s * 100),
    v: Math.round(v * 100),
  };
}

export function hexToHSV(hexString: string): HsvColor {
  return rgbToHSV(hexToRgb(hexString));
}

export function hsvToRgb(hsv: { h: number; s: number; v: number }) {
  let { h, s, v } = hsv;

  s /= 100;
  v /= 100;

  const c = v * s;
  const hh = h / 60;
  const x = c * (1 - Math.abs((hh % 2) - 1));

  let r = 0,
    g = 0,
    b = 0;

  if (hh >= 0 && hh < 1) {
    r = c;
    g = x;
    b = 0;
  } else if (hh < 2) {
    r = x;
    g = c;
    b = 0;
  } else if (hh < 3) {
    r = 0;
    g = c;
    b = x;
  } else if (hh < 4) {
    r = 0;
    g = x;
    b = c;
  } else if (hh < 5) {
    r = x;
    g = 0;
    b = c;
  } else {
    r = c;
    g = 0;
    b = x;
  }

  const m = v - c;

  return {
    r: Math.round((r + m) * 255),
    g: Math.round((g + m) * 255),
    b: Math.round((b + m) * 255),
  };
}

export function hsvToHex(hsv: { h: number; s: number; v: number }) {
  const { r, g, b } = hsvToRgb(hsv);

  return '#' + [r, g, b].map((x) => x.toString(16).padStart(2, '0')).join('');
}
