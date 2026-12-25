import { expect, test } from "vitest";
import { parseColor } from "./color";
import { buildPalette } from "./palette";
import { toTailwindTheme } from "./tailwindTheme";

const theme = (color: string) => toTailwindTheme(buildPalette(parseColor(color)!));

test("sets every shadcn color in light and dark, and maps it for Tailwind", () => {
  const css = theme("#7639B3");
  const names = [...css.matchAll(/--color-([\w-]+): var\(--\1\);/g)].map((match) => match[1]);
  expect(names).toHaveLength(30);
  expect(names).toEqual(expect.arrayContaining(["background", "card", "popover", "muted", "border", "input", "ring"]));
  for (const name of names) expect(css.split(`  --${name}: oklch(`)).toHaveLength(3);
});

test("tints the dark background with the main hue, and leaves grays neutral", () => {
  const darkBackground = (color: string) =>
    theme(color)
      .split(".dark {")[1]!
      .match(/--background: (.*);/)![1];
  expect(darkBackground("#7639B3")).toBe("oklch(0.19 0.035 303)");
  expect(darkBackground("#808080")).toBe("oklch(0.19 0 0)");
});
