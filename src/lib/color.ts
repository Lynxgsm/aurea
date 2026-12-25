/** h in degrees, s / v / a between 0 and 1. */
export type Color = { h: number; s: number; v: number; a: number };
export type Rgb = [number, number, number];

export function toRgb({ h, s, v }: Color): Rgb {
  const channel = (n: number) => {
    const k = (n + h / 60) % 6;
    return Math.round(255 * (v - v * s * Math.max(0, Math.min(k, 4 - k, 1))));
  };
  return [channel(5), channel(3), channel(1)];
}

function fromRgb([r, g, b]: Rgb, a: number): Color {
  const max = Math.max(r, g, b);
  const delta = max - Math.min(r, g, b);
  let h = 0;
  if (delta) {
    if (max === r) h = ((g - b) / delta + 6) % 6;
    else if (max === g) h = (b - r) / delta + 2;
    else h = (r - g) / delta + 4;
  }
  return { h: h * 60, s: max && delta / max, v: max / 255, a };
}

const hexByte = (n: number) => Math.round(n).toString(16).padStart(2, "0");

export function toHex(color: Color) {
  const alpha = color.a < 1 ? hexByte(color.a * 255) : "";
  return `#${toRgb(color).map(hexByte).join("")}${alpha}`.toUpperCase();
}

export function toRgba(color: Color) {
  return `rgba(${toRgb(color).join(", ")}, ${Number(color.a.toFixed(2))})`;
}

export function parseColor(text: string): Color | null {
  const input = text.trim();

  const hex = input.match(/^#?([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i)?.[1];
  if (hex) {
    const full = hex.length < 6 ? hex.replace(/./g, "$&$&") : hex;
    const byte = (i: number) => parseInt(full.slice(i, i + 2), 16);
    return fromRgb([byte(0), byte(2), byte(4)], full.length === 8 ? byte(6) / 255 : 1);
  }

  const parts = input
    .match(/^rgba?\(([^)]+)\)$/i)?.[1]
    ?.trim()
    .split(/\s*[,/]\s*|\s+/);
  if (!parts || parts.length < 3 || parts.length > 4) return null;
  const [r, g, b] = parts.map((part) => (/^\d+(\.\d+)?$/.test(part) ? Number(part) : NaN)) as Rgb;
  const alphaText = parts[3] ?? "1";
  const alpha = /^(\d+|\d*\.\d+)%?$/.test(alphaText)
    ? parseFloat(alphaText) / (alphaText.endsWith("%") ? 100 : 1)
    : NaN;
  if (![r, g, b].every((n) => n <= 255) || !(alpha <= 1)) return null;
  return fromRgb([r, g, b], alpha);
}

/** The opaque color seen when a translucent one sits on white. */
export const overWhite = (color: Color) => toRgb(color).map((c) => c * color.a + 255 * (1 - color.a)) as Rgb;

export const rgbToHex = (rgb: Rgb) => `#${rgb.map(hexByte).join("")}`;

export const toLinear = (rgb: Rgb) =>
  rgb.map((c) => {
    const n = c / 255;
    return n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4;
  }) as Rgb;

export function toOklab(rgb: Rgb): [lightness: number, a: number, b: number] {
  const [r, g, b] = toLinear(rgb);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

export function oklchParts(color: Color) {
  const [lightness, a, b] = toOklab(toRgb(color));
  const chroma = Math.hypot(a, b);
  const hue = chroma < 0.0005 ? 0 : ((Math.atan2(b, a) * 180) / Math.PI + 360) % 360;
  return { lightness, chroma, hue };
}

export const formatOklch = (lightness: number, chroma: number, hue: number, alpha = 1) =>
  `oklch(${Number(lightness.toFixed(4))} ${Number(chroma.toFixed(4))} ${Number(hue.toFixed(2))}${
    alpha < 1 ? ` / ${Math.round(alpha * 100)}%` : ""
  })`;

export function toOklch(color: Color) {
  const { lightness, chroma, hue } = oklchParts(color);
  return formatOklch(lightness, chroma, hue, color.a);
}
