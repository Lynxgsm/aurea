import { type Color, parseColor, toHex } from "./color";
import { buildPalette } from "./palette";
import { checkPairs, GOOD_SCORE, scorePalette } from "./readability";

const scoreColor = (color: Color) => scorePalette(checkPairs(buildPalette(color)));

const MAX_HUE_SHIFT = 60;

function closestGoodColor({ h, s, v }: Color, a: number): Color | null {
  let best: Color | null = null;
  let bestDistance = Infinity;
  for (let shift = -MAX_HUE_SHIFT; shift <= MAX_HUE_SHIFT; shift += 4)
    for (let ds = -1; ds <= 1; ds += 0.04)
      for (let dv = -1; dv <= 1; dv += 0.02) {
        if (s + ds < 0 || s + ds > 1 || v + dv < 0 || v + dv > 1) continue;
        // Brightness is the cheapest to give up: a perceptual distance turned vivid colors gray.
        const distance = Math.hypot((s * shift) / 40, ds, dv / 2);
        if (distance >= bestDistance) continue;
        // Scored after hex rounding, so that a saved or shared color keeps its score.
        const candidate = parseColor(toHex({ h: (h + shift + 360) % 360, s: s + ds, v: v + dv, a }))!;
        if (scoreColor(candidate) >= GOOD_SCORE) {
          best = candidate;
          bestDistance = distance;
        }
      }
  return best;
}

/** The closest color with a good score. Drops the transparency only when no color can keep it. */
export const improveColor = (color: Color) => closestGoodColor(color, color.a) ?? closestGoodColor(color, 1)!;

const between = (min: number, max: number) => min + Math.random() * (max - min);

/** The most vivid of a few random colors scoring at least 7. Every hue has some, so the loop always ends. */
export function randomReadableColor(h = between(0, 360)): Color {
  const candidates: Color[] = [];
  while (candidates.length < 4) {
    const color = { h, s: between(0.3, 1), v: between(0.18, 1), a: 1 };
    if (scoreColor(color) >= 7) candidates.push(color);
  }
  return candidates.reduce((best, color) => (color.s * color.v > best.s * best.v ? color : best));
}
