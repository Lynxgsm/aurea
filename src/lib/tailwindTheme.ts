import { type Color, parseColor, toHex, toOklch } from "./color";
import { displayColors, type Palette, type Role } from "./palette";

/** Tailwind v4 CSS using the shadcn/ui token names. */
export function toTailwindTheme(palette: Palette) {
  const display = displayColors(palette);
  const token = (name: string, color: Color) => `  --${name}: ${toOklch(color)}; /* ${toHex(color)} */`;
  const pair = (name: string, role: Role) => [
    token(name, palette[role]),
    token(`${name}-foreground`, parseColor(display[role].ink)!),
  ];
  const brand = [...pair("primary", "main"), ...pair("secondary", "light"), ...pair("accent", "accent")];
  const names = [
    "foreground",
    "primary",
    "primary-foreground",
    "secondary",
    "secondary-foreground",
    "accent",
    "accent-foreground",
  ];

  return [
    ":root {",
    token("foreground", palette.dark),
    ...brand,
    "}",
    "",
    ".dark {",
    token("foreground", palette.light),
    ...brand,
    "}",
    "",
    "@theme inline {",
    ...names.map((name) => `  --color-${name}: var(--${name});`),
    "}",
    "",
  ].join("\n");
}
