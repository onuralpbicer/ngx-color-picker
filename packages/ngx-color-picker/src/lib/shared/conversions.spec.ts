import { cleanHexString, hexToHSV, hexToRgb, hsvToRgb, rgbToHSV, } from './conversions';

describe('cleanHexString', () => {
  it('should clean valid hex strings', () => {
    expect(cleanHexString('#ff0000')).toBe('ff0000');
    expect(cleanHexString('#ff1122')).toBe('ff1122');
    expect(cleanHexString('#f12')).toBe('ff1122');
  });
});

describe('hexToRgb', () => {
  it('should handle valid hex strings', () => {
    expect(hexToRgb('#ff0000')).toMatchObject({
      r: 255,
      g: 0,
      b: 0,
    });
    expect(hexToRgb('#ff1122')).toMatchObject({
      r: 255,
      g: 17,
      b: 34,
    });
    expect(hexToRgb('#f12')).toMatchObject({
      r: 255,
      g: 17,
      b: 34,
    });
  });

  it('should handle invalid hex strings', () => {
    expect(() => hexToRgb('#ffgg00')).toThrowErrorMatchingSnapshot(
      'Invalid hex string',
    );
  });
});

describe('conversion', () => {
  it('should convert rgb to hsv correctly', () => {
    expect(rgbToHSV({ r: 255, g: 0, b: 0 })).toMatchObject({
      h: 0,
      s: 100,
      v: 100,
    });

    expect(rgbToHSV({ r: 255, g: 255, b: 0 })).toMatchObject({
      h: 60,
      s: 100,
      v: 100,
    });

    expect(rgbToHSV({ r: 100, g: 255, b: 50 })).toMatchObject({
      h: 105,
      s: 80,
      v: 100,
    });
  });

  it('should convert hex to hsv correctly', () => {
    expect(hexToHSV('#ff0000')).toMatchObject({
      h: 0,
      s: 100,
      v: 100,
    });

    expect(hexToHSV('#ffff00')).toMatchObject({
      h: 60,
      s: 100,
      v: 100,
    });

    expect(hexToHSV('#64ff32')).toMatchObject({
      h: 105,
      s: 80,
      v: 100,
    });
  });

  it('should convert from hsv to rgb', () => {
    expect(hsvToRgb({ h: 0, s: 100, v: 100 })).toEqual({
      r: 255,
      g: 0,
      b: 0,
    });

    expect(hsvToRgb({ h: 120, s: 100, v: 100 })).toEqual({
      r: 0,
      g: 255,
      b: 0,
    });

    expect(hsvToRgb({ h: 240, s: 100, v: 100 })).toEqual({
      r: 0,
      g: 0,
      b: 255,
    });
    expect(hsvToRgb({ h: 60, s: 100, v: 100 })).toEqual({
      r: 255,
      g: 255,
      b: 0,
    });
    expect(hsvToRgb({ h: 999, s: 0, v: 50 })).toEqual({
      r: 128,
      g: 128,
      b: 128,
    });
    expect(hsvToRgb({ h: 200, s: 100, v: 0 })).toEqual({
      r: 0,
      g: 0,
      b: 0,
    });
  });
});
