import { expect, test } from "vitest";
import { parseColor, toHex, toOklch, toRgba } from "./color";

test("parses hex and rgba, and keeps alpha", () => {
  for (const hex of ["#7B2FBE", "#000000", "#FFFFFF", "#FF0000", "#00FF7F", "#12345680"]) {
    expect(toHex(parseColor(hex)!)).toBe(hex);
  }
  expect(toHex(parseColor("f0a")!)).toBe("#FF00AA");
  expect(toRgba(parseColor("rgba(123, 47, 190, 0.5)")!)).toBe("rgba(123, 47, 190, 0.5)");
  expect(toRgba(parseColor("rgb(123 47 190 / 50%)")!)).toBe("rgba(123, 47, 190, 0.5)");
});

test("rejects invalid colors", () => {
  for (const bad of ["", "#12", "#12345", "#ggg", "rgb(1,2)", "rgb(256,0,0)", "rgba(1,2,3,2)", "rgb(a,b,c)"]) {
    expect(parseColor(bad)).toBeNull();
  }
});

test("converts to oklch", () => {
  expect(toOklch(parseColor("#FF0000")!)).toBe("oklch(0.628 0.2577 29.23)");
  expect(toOklch(parseColor("#FFFFFF")!)).toBe("oklch(1 0 0)");
  expect(toOklch(parseColor("rgba(0, 0, 0, 0.5)")!)).toBe("oklch(0 0 0 / 50%)");
});
