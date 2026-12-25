import { type Color, overWhite, type Rgb, rgbToHex } from "./color";
import { contrast, TEXT_CONTRAST } from "./contrast";

export const GOLDEN_ANGLE = 137.5;
export const GOLDEN_CUT = 0.382;

export function buildPalette(main: Color) {
  return {
    main,
    accent: { ...main, h: (main.h - GOLDEN_ANGLE + 360) % 360, v: 0.95 },
    light: { ...main, s: main.s * GOLDEN_CUT, v: 0.81 },
    dark: { ...main, v: main.v * GOLDEN_CUT },
  };
}

export type Palette = ReturnType<typeof buildPalette>;
export type Role = keyof Palette;

/** Opaque colors as seen on white, each with a text color readable on it (WCAG AA). */
export function displayColors(palette: Palette) {
  const dark = overWhite(palette.dark);
  const inks: Rgb[] = [dark, [255, 255, 255], [0, 0, 0]];
  const display = (role: Role) => {
    const fill = overWhite(palette[role]);
    return { fill: rgbToHex(fill), ink: rgbToHex(inks.find((ink) => contrast(ink, fill) >= TEXT_CONTRAST)!) };
  };
  return {
    main: display("main"),
    accent: display("accent"),
    light: display("light"),
    dark: display("dark"),
  };
}
