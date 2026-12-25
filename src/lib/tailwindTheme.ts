import { type Color, formatOklch, oklchParts, parseColor, toHex, toOklch } from "./color";
import { displayColors, type Palette, type Role } from "./palette";

type Tint = [lightness: number, maxChroma: number];

/** Neutrals tinted with the main hue. Fixed lightness keeps the text readable whatever the color. */
const LIGHT = {
  background: [0.985, 0.01],
  card: [1, 0],
  muted: [0.955, 0.015],
  "muted-foreground": [0.45, 0.04],
  border: [0.9, 0.02],
  input: [0.85, 0.025],
  ring: [0.55, 0.12],
} satisfies Record<string, Tint>;

const DARK: typeof LIGHT = {
  background: [0.19, 0.035],
  card: [0.24, 0.04],
  muted: [0.29, 0.045],
  "muted-foreground": [0.8, 0.03],
  border: [0.34, 0.045],
  input: [0.4, 0.045],
  ring: [0.7, 0.12],
};
const DARK_FOREGROUND: Tint = [0.96, 0.015];

/** Tailwind v4 CSS using the shadcn/ui token names. */
export function toTailwindTheme(palette: Palette) {
  const display = displayColors(palette);
  const { chroma, hue } = oklchParts(palette.main);
  const tint = ([lightness, maxChroma]: Tint) => formatOklch(lightness, Math.min(chroma, maxChroma), hue);
  const exact = (color: Color) => `${toOklch(color)}; /* ${toHex(color)} */`;
  const pair = (name: string, role: Role) => ({
    [name]: exact(palette[role]),
    [`${name}-foreground`]: exact(parseColor(display[role].ink)!),
  });

  const theme = (tints: typeof LIGHT, foreground: string) => {
    const border = tint(tints.border);
    const card = tint(tints.card);
    const muted = tint(tints.muted);
    const mutedForeground = tint(tints["muted-foreground"]);
    const ring = tint(tints.ring);
    return {
      background: tint(tints.background),
      foreground,
      card,
      "card-foreground": foreground,
      popover: card,
      "popover-foreground": foreground,
      ...pair("primary", "main"),
      ...pair("secondary", "light"),
      muted,
      "muted-foreground": mutedForeground,
      ...pair("accent", "accent"),
      border,
      input: tint(tints.input),
      ring,
      "chart-1": exact(palette.main),
      "chart-2": exact(palette.accent),
      "chart-3": exact(palette.light),
      "chart-4": ring,
      "chart-5": mutedForeground,
      sidebar: card,
      "sidebar-foreground": foreground,
      ...pair("sidebar-primary", "main"),
      "sidebar-accent": muted,
      "sidebar-accent-foreground": foreground,
      "sidebar-border": border,
      "sidebar-ring": ring,
    };
  };

  const light = theme(LIGHT, exact({ ...palette.dark, a: 1 }));
  const block = (selector: string, declarations: string[]) => [`${selector} {`, ...declarations, "}", ""];
  const declare = (scheme: string, tokens: Record<string, string>) => [
    `  color-scheme: ${scheme};`,
    ...Object.entries(tokens).map(([name, value]) => `  --${name}: ${value.includes(";") ? value : `${value};`}`),
  ];

  return [
    ...block(":root", declare("light", light)),
    ...block(".dark", declare("dark", theme(DARK, tint(DARK_FOREGROUND)))),
    ...block(
      "@theme inline",
      Object.keys(light).map((name) => `  --color-${name}: var(--${name});`),
    ),
  ].join("\n");
}
