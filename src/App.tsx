import { type CSSProperties, useState } from "react";
import { Backdrop } from "./components/Backdrop";
import { SitePreview } from "./components/demos/SitePreview";
import { GoldenPalette } from "./components/palette/GoldenPalette";
import { Recipe } from "./components/palette/Recipe";
import { SavedPalettes } from "./components/palette/SavedPalettes";
import { Picker } from "./components/picker/Picker";
import { Readability } from "./components/readability/Readability";
import { useSavedColors } from "./hooks/useSavedColors";
import type { Color } from "./lib/color";
import { buildPalette, displayColors } from "./lib/palette";
import { colorFromUrl } from "./lib/shareLink";

const STORY_PURPLE: Color = { h: 270, s: 0.68, v: 0.7, a: 1 };

export function App() {
  const [color, setColor] = useState(() => colorFromUrl() ?? STORY_PURPLE);
  const { favorites, recents, isFavorite, toggleFavorite } = useSavedColors(color);
  const palette = buildPalette(color);
  const display = displayColors(palette);
  const variables = Object.fromEntries(
    Object.entries(display).flatMap(([role, { fill, ink }]) => [
      [`--${role}`, fill],
      [`--on-${role}`, ink],
    ]),
  ) as CSSProperties;

  return (
    <div style={variables} className="palette">
      <div className="isolate min-h-dvh bg-paper font-sans text-ink">
        <Backdrop />
        <main className="mx-auto max-w-[1400px] px-4 pt-8 pb-28 lg:pb-16 sm:px-8 ">
          <h1 className="max-w-[24ch] text-4xl leading-none font-bold tracking-tight text-balance sm:text-5xl lg:max-w-none">
            Une couleur, et le nombre d’or fait la suite.
          </h1>
          <p className="mt-3 text-lg text-soft">
            Choisissez une couleur : l’accent, la claire et la sombre se calculent toutes seules.
          </p>
          <div className="mt-6 grid items-start gap-10 lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[360px_minmax(0,1fr)] xl:gap-14">
            <Picker color={color} accent={palette.accent} onChange={setColor} />
            <div>
              <GoldenPalette
                palette={palette}
                isFavorite={isFavorite}
                onToggleFavorite={toggleFavorite}
                onChange={setColor}
              />
              <SavedPalettes favorites={favorites} recents={recents} onPick={setColor} />
              <Recipe palette={palette} />
              <section className="mt-20">
                <h2 className="text-3xl font-bold tracking-tight">Exemples de sites avec votre palette</h2>
                <SitePreview hue={color.h} />
              </section>
              <Readability palette={palette} />
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
