import type { Color } from "../../lib/color";
import { formatNumber } from "../../lib/format";
import type { Palette } from "../../lib/palette";
import { checkPairs, GOOD_SCORE, scorePalette } from "../../lib/readability";
import { linkTo } from "../../lib/shareLink";
import { improveColor } from "../../lib/suggestions";
import { toTailwindTheme } from "../../lib/tailwindTheme";
import { CopyIcon } from "./CopyIcon";

export type CopyTarget = "theme" | "link";

const SECONDARY_BUTTON =
  "cursor-pointer rounded-xl bg-white px-4 py-3 font-semibold transition-[scale] duration-400 ease-spring hover:scale-103 active:scale-96";

export function PaletteActions({
  palette,
  isFavorite,
  onToggleFavorite,
  onChange,
  copy,
  messageFor,
}: {
  palette: Palette;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onChange: (color: Color) => void;
  copy: (target: CopyTarget, text: string) => void;
  messageFor: (target: CopyTarget) => string | null;
}) {
  const score = scorePalette(checkPairs(palette));

  return (
    <div className="mt-5 flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          title="Variables CSS pour Tailwind v4 et shadcn/ui"
          onClick={() => copy("theme", toTailwindTheme(palette))}
          className="group flex cursor-pointer items-center gap-3 rounded-xl bg-ink px-5 py-3 font-semibold text-paper transition-[scale] duration-400 ease-spring hover:scale-103 active:scale-96"
        >
          <CopyIcon done={messageFor("theme") === "Copié"} className="size-5" />
          <span key={messageFor("theme") ?? "label"} className="pop">
            {messageFor("theme") ?? "Copier pour Tailwind"}
          </span>
        </button>
        <button type="button" aria-pressed={isFavorite} onClick={onToggleFavorite} className={SECONDARY_BUTTON}>
          <span key={String(isFavorite)} className="pop block">
            {isFavorite ? "Enregistrée" : "Enregistrer"}
          </span>
        </button>
        <button type="button" onClick={() => copy("link", linkTo(palette.main))} className={SECONDARY_BUTTON}>
          <span key={messageFor("link") ?? "label"} className="pop block">
            {messageFor("link") ?? "Copier le lien"}
          </span>
        </button>
      </div>
      <div className="flex flex-wrap items-baseline gap-x-5 gap-y-1 font-semibold">
        <a href="#lisibilite" className="tabular-nums underline underline-offset-4">
          Lisibilité : {formatNumber(score)} sur 10
        </a>
        {score < GOOD_SCORE && (
          <button
            type="button"
            title="Passer à la couleur la plus proche qui se lit bien"
            onClick={(event) => {
              (event.currentTarget.previousElementSibling as HTMLElement).focus({ preventScroll: true });
              onChange(improveColor(palette.main));
            }}
            className="pop cursor-pointer underline underline-offset-4"
          >
            Améliorer ma couleur
          </button>
        )}
      </div>
    </div>
  );
}
