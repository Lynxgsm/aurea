import { overWhite, toOklab } from "./color";
import { contrast, LARGE_TEXT_CONTRAST, TEXT_CONTRAST } from "./contrast";
import type { Palette, Role } from "./palette";

// Heuristic, no standard defines it: vivid opposite hues of similar lightness seem to flicker at their edge.
const VIBRATING_HUE_GAP = 0.2;
const VIVID_CHROMA = 0.12;

const PAIRS: [Role, Role][] = [
  ["main", "accent"],
  ["main", "light"],
  ["main", "dark"],
  ["light", "dark"],
  ["accent", "dark"],
  ["light", "accent"],
];

export function checkPairs(palette: Palette) {
  return PAIRS.map(([background, text]) => {
    const [a, b] = [overWhite(palette[background]), overWhite(palette[text])];
    const [[, ...hueA], [, ...hueB]] = [toOklab(a), toOklab(b)];
    const ratio = contrast(a, b);
    const hueGap = Math.hypot(hueA[0] - hueB[0], hueA[1] - hueB[1]);
    const bothVivid = Math.min(Math.hypot(...hueA), Math.hypot(...hueB)) > VIVID_CHROMA;
    return {
      background,
      text,
      ratio,
      vibrates: bothVivid && ratio < LARGE_TEXT_CONTRAST && hueGap > VIBRATING_HUE_GAP,
    };
  });
}

export type PairCheck = ReturnType<typeof checkPairs>[number];

// The recipe caps the light shade at 81 % brightness, so at most 4 of the 6 pairs can reach 4.5 together.
const BEST_READABLE_PAIRS = 4;
const VIBRATION_PENALTY = 0.15;

/** Out of 10: readable pairs count 1, large-text pairs 0.5, then 15 % off per vibrating pair. */
export function scorePalette(pairs: PairCheck[]) {
  const points = pairs.reduce(
    (sum, { ratio }) => sum + (ratio >= TEXT_CONTRAST ? 1 : ratio >= LARGE_TEXT_CONTRAST ? 0.5 : 0),
    0,
  );
  const vibrating = pairs.filter(({ vibrates }) => vibrates).length;
  return 10 * Math.min(1, points / BEST_READABLE_PAIRS) * (1 - VIBRATION_PENALTY * vibrating);
}

export const GOOD_SCORE = 8;
