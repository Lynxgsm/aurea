import { type Color, parseColor } from "../../lib/color";
import { buildPalette, displayColors } from "../../lib/palette";
import { m } from "../../paraglide/messages";

function Row({ title, colors, onPick }: { title: string; colors: string[]; onPick: (color: Color) => void }) {
  if (!colors.length) return null;

  return (
    <div>
      <h2 className="text-lg font-bold">{title}</h2>
      <ul className="mt-2 flex flex-wrap gap-2">
        {colors.map((hex) => {
          const color = parseColor(hex)!;
          return (
            <li key={hex} className="pop">
              <button
                type="button"
                title={hex}
                aria-label={m.palettes_pick({ hex })}
                onClick={() => onPick(color)}
                className="flex h-11 w-20 cursor-pointer overflow-hidden rounded-xl border-3 border-surface transition-[scale] duration-400 ease-spring hover:scale-110 active:scale-90"
              >
                {Object.entries(displayColors(buildPalette(color))).map(([role, { fill }]) => (
                  <span key={role} className="h-full grow first:grow-[2.6]" style={{ background: fill }} />
                ))}
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function SavedPalettes({
  favorites,
  recents,
  onPick,
}: {
  favorites: string[];
  recents: string[];
  onPick: (color: Color) => void;
}) {
  if (!favorites.length && !recents.length) return null;

  return (
    <section aria-label={m.palettes_label()} className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
      <Row title={m.palettes_saved()} colors={favorites} onPick={onPick} />
      <Row title={m.palettes_recent()} colors={recents} onPick={onPick} />
    </section>
  );
}
