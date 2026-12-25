import { expect, test } from "vitest";
import { parseColor } from "./color";
import { buildPalette } from "./palette";
import { checkPairs, scorePalette } from "./readability";

test("flags vivid pairs of similar lightness only", () => {
  const vibrating = (color: string) =>
    checkPairs(buildPalette(parseColor(color)!))
      .filter((pair) => pair.vibrates)
      .map((pair) => `${pair.background}/${pair.text}`);
  expect(vibrating("#B35F2B")).toEqual(["main/accent"]);
  expect(vibrating("#FF0000")).toContain("main/accent");
  expect(vibrating("#7639B3")).toEqual([]);
  expect(vibrating("#808080")).toEqual([]);
  expect(vibrating("rgba(255, 0, 0, 0)")).toEqual([]);
});

test("scores palettes out of 10", () => {
  const score = (color: string) => scorePalette(checkPairs(buildPalette(parseColor(color)!)));
  expect(score("#000000")).toBe(10);
  expect(score("#7639B3")).toBe(7.5);
  expect(score("#B35F2B")).toBeLessThan(5);
  expect(score("rgba(255, 0, 0, 0)")).toBe(0);
});

test("never has more than 4 pairs readable at once", () => {
  for (let h = 0; h < 360; h += 5)
    for (let s = 0; s <= 1; s += 0.1)
      for (let v = 0; v <= 1; v += 0.1) {
        const readable = checkPairs(buildPalette({ h, s, v, a: 1 })).filter((pair) => pair.ratio >= 4.5);
        expect(readable.length).toBeLessThanOrEqual(4);
      }
});
