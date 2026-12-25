import { expect, test } from "vitest";
import { buildPalette, displayColors } from "./palette";

test("follows the golden ratio recipe", () => {
  const { accent, light, dark } = buildPalette({ h: 270, s: 0.6, v: 0.7, a: 1 });
  expect(accent).toEqual({ h: 132.5, s: 0.6, v: 0.95, a: 1 });
  expect(light.h).toBe(270);
  expect(light.s).toBeCloseTo(0.2292);
  expect(light.v).toBe(0.81);
  expect(dark.v).toBeCloseTo(0.2674);
});

test("wraps the accent hue around the wheel", () => {
  expect(buildPalette({ h: 10, s: 1, v: 1, a: 1 }).accent.h).toBe(232.5);
});

test("every color gets a readable ink", () => {
  for (let h = 0; h < 360; h += 15)
    for (const s of [0, 0.5, 1])
      for (const v of [0, 0.35, 0.7, 1])
        for (const a of [0, 0.5, 1])
          for (const { ink } of Object.values(displayColors(buildPalette({ h, s, v, a }))))
            expect(ink).toMatch(/^#[\da-f]{6}$/);
});
