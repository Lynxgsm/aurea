import { formatNumber, formatPercent } from "../../lib/format";
import type { Palette } from "../../lib/palette";
import { ROLE_NAMES } from "../roleNames";

export function Recipe({ palette }: { palette: Palette }) {
  const { main, accent, light, dark } = palette;
  const recipe = [
    {
      name: ROLE_NAMES.accent,
      formula: `Teinte ${formatNumber(main.h)}° − 137,5° =`,
      result: `${formatNumber(accent.h)}°`,
      rest: "Luminosité fixée à 95 %",
    },
    {
      name: ROLE_NAMES.light,
      formula: `Saturation ${formatPercent(main.s)} × 0,382 =`,
      result: formatPercent(light.s),
      rest: "Luminosité fixée à 81 %",
    },
    {
      name: ROLE_NAMES.dark,
      formula: `Luminosité ${formatPercent(main.v)} × 0,382 =`,
      result: formatPercent(dark.v),
      rest: "Teinte et saturation gardées",
    },
  ];

  return (
    <details className="mt-8">
      <summary className="w-fit cursor-pointer text-lg font-bold">Voir le calcul</summary>
      <dl className="mt-4 grid gap-5 sm:grid-cols-3">
        {recipe.map(({ name, formula, result, rest }) => (
          <div key={name}>
            <dt className="text-lg font-bold">{name}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-soft tabular-nums">
              {formula} <strong className="text-ink">{result}</strong>
              <br />
              {rest}
            </dd>
          </div>
        ))}
      </dl>
    </details>
  );
}
