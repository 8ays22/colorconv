export type Target = "rgb" | "hsl";

export interface RGB {
  r: number;
  g: number;
  b: number;
}

export interface HSL {
  h: number;
  s: number;
  l: number;
}

export class ColorError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ColorError";
  }
}

export function normalizeHex(input: string): string {
  const raw = input.trim().replace(/^#/, "").toLowerCase();
  if (raw.length === 3 && /^[0-9a-f]{3}$/.test(raw)) {
    return raw
      .split("")
      .map((part) => part + part)
      .join("");
  }
  if (raw.length === 6 && /^[0-9a-f]{6}$/.test(raw)) {
    return raw;
  }
  throw new ColorError(`invalid hex color: ${input}`);
}

export function parseHex(input: string): RGB {
  const hex = normalizeHex(input);
  return {
    r: Number.parseInt(hex.slice(0, 2), 16),
    g: Number.parseInt(hex.slice(2, 4), 16),
    b: Number.parseInt(hex.slice(4, 6), 16),
  };
}

export function rgbToHex(rgb: RGB): string {
  return (
    "#" +
    [rgb.r, rgb.g, rgb.b]
      .map((value) => clampByte(value).toString(16).padStart(2, "0"))
      .join("")
  );
}

export function rgbToHsl(rgb: RGB): HSL {
  const r = clampByte(rgb.r) / 255;
  const g = clampByte(rgb.g) / 255;
  const b = clampByte(rgb.b) / 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const delta = max - min;
  let hue = 0;

  if (delta !== 0) {
    if (max === r) {
      hue = ((g - b) / delta) % 6;
    } else if (max === g) {
      hue = (b - r) / delta + 2;
    } else {
      hue = (r - g) / delta + 4;
    }
  }

  const lightness = (max + min) / 2;
  const saturation =
    delta === 0 ? 0 : delta / (1 - Math.abs(2 * lightness - 1));

  return {
    h: Math.round((hue * 60 + 360) % 360),
    s: Math.round(saturation * 100),
    l: Math.round(lightness * 100),
  };
}

export function formatRgb(rgb: RGB): string {
  return `rgb(${clampByte(rgb.r)}, ${clampByte(rgb.g)}, ${clampByte(rgb.b)})`;
}

export function formatHsl(hsl: HSL): string {
  return `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
}

export function convertHex(input: string, target: Target): string {
  const rgb = parseHex(input);
  return target === "rgb" ? formatRgb(rgb) : formatHsl(rgbToHsl(rgb));
}

function clampByte(value: number): number {
  return Math.max(0, Math.min(255, Math.round(value)));
}
