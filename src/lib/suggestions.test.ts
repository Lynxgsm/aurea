import { expect, test } from "vitest";
import { parseColor, toHex } from "./color";
import { buildPalette } from "./palette";
import { checkPairs, GOOD_SCORE, scorePalette } from "./readability";
import { improveColor, randomReadableColor } from "./suggestions";

test("random colors score at least 7 for every hue", () => {
  for (let h = 0; h < 360; h++) {
    for (let i = 0; i < 5; i++) {
      expect(scorePalette(checkPairs(buildPalette(randomReadableColor(h))))).toBeGreaterThanOrEqual(7);
    }
  }
});

test("improves any color to a good score that survives a round trip through hex", () => {
  const colors = Array.from({ length: 24 }, (_, i) => ({ h: i * 15, s: 1, v: 1, a: 1 }));
  for (const color of [...colors, parseColor("#FFFFFF")!, parseColor("#808080")!, parseColor("#B35F2B33")!]) {
    const saved = parseColor(toHex(improveColor(color)))!;
    expect(scorePalette(checkPairs(buildPalette(saved)))).toBeGreaterThanOrEqual(GOOD_SCORE);
  }
});
