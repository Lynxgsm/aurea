import { expect, test } from "vitest";
import { parseColor } from "./color";
import { buildPalette } from "./palette";
import { toTailwindTheme } from "./tailwindTheme";

test("exports every token in light and dark, and maps it for Tailwind", () => {
  const theme = toTailwindTheme(buildPalette(parseColor("#7639B3")!));
  const names = [...theme.matchAll(/--color-([\w-]+): var\(--\1\);/g)].map((match) => match[1]);
  expect(names).toHaveLength(7);
  for (const name of names) expect(theme.split(`  --${name}: oklch(`)).toHaveLength(3);
});
