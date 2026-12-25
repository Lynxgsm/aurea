import { formatNumber, formatPercent } from "../../lib/format";
import { GOLDEN_ANGLE, GOLDEN_CUT, type Palette } from "../../lib/palette";
import { m } from "../../paraglide/messages";
import { ROLE_NAMES } from "../roleNames";

export function Recipe({ palette }: { palette: Palette }) {
  const { main, accent, light, dark } = palette;
  const cut = formatNumber(GOLDEN_CUT, { maximumFractionDigits: 3 });
  const recipe = [
    {
      name: ROLE_NAMES.accent(),
      formula: m.recipe_accent({ hue: formatNumber(main.h), angle: formatNumber(GOLDEN_ANGLE) }),
      result: `${formatNumber(accent.h)}°`,
      rest: m.recipe_brightness({ value: formatPercent(accent.v) }),
    },
    {
      name: ROLE_NAMES.light(),
      formula: m.recipe_light({ value: formatPercent(main.s), cut }),
      result: formatPercent(light.s),
      rest: m.recipe_brightness({ value: formatPercent(light.v) }),
    },
    {
      name: ROLE_NAMES.dark(),
      formula: m.recipe_dark({ value: formatPercent(main.v), cut }),
      result: formatPercent(dark.v),
      rest: m.recipe_kept(),
    },
  ];

  return (
    <details className="mt-8">
      <summary className="w-fit cursor-pointer text-lg font-bold">{m.recipe_title()}</summary>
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
