import { useCopy } from "../../hooks/useCopy";
import { type Color, toHex } from "../../lib/color";
import type { Palette, Role } from "../../lib/palette";
import { m } from "../../paraglide/messages";
import { ROLE_NAMES } from "../roleNames";
import { CopyIcon } from "./CopyIcon";
import { type CopyTarget, PaletteActions } from "./PaletteActions";
import { Spiral } from "./Spiral";

const TILES: { role: Role; className: string }[] = [
  { role: "main", className: "[grid-area:main] bg-main text-on-main origin-right items-start sm:text-2xl" },
  { role: "light", className: "[grid-area:light] bg-light text-on-light origin-bottom items-end sm:text-xl" },
  { role: "accent", className: "[grid-area:accent] bg-accent text-on-accent origin-left items-start" },
  { role: "dark", className: "[grid-area:dark] bg-dark text-on-dark origin-right items-end" },
];

export function GoldenPalette({
  palette,
  isFavorite,
  onToggleFavorite,
  onChange,
}: {
  palette: Palette;
  isFavorite: boolean;
  onToggleFavorite: () => void;
  onChange: (color: Color) => void;
}) {
  const { copy, message, messageFor } = useCopy<Role | CopyTarget>();

  return (
    <section aria-label={m.palette_label()}>
      <div className="golden relative overflow-hidden rounded-xl">
        {TILES.map(({ role, className }, index) => (
          <button
            key={role}
            type="button"
            onClick={() => copy(role, toHex(palette[role]))}
            title={m.copy_hex()}
            aria-label={m.copy_color({ name: ROLE_NAMES[role]().toLowerCase(), hex: toHex(palette[role]) })}
            className={`unfold group relative flex min-w-0 cursor-pointer p-3 text-left focus-visible:-outline-offset-6 focus-visible:outline-current xl:p-4 ${className}`}
            style={{ animationDelay: `${index * 110}ms` }}
          >
            <span className="block transition-transform duration-500 ease-spring group-hover:translate-x-1.5 group-active:scale-95">
              <span className="block leading-tight font-bold">{ROLE_NAMES[role]()}</span>
              <span
                key={messageFor(role) ?? "hex"}
                className="pop block text-[0.8em] leading-snug font-medium tabular-nums"
              >
                {messageFor(role) ?? toHex(palette[role])}
              </span>
            </span>
            <CopyIcon
              done={messageFor(role) === m.copy_done()}
              className="absolute top-3 right-3 size-4 sm:top-4 sm:right-4 sm:size-5"
            />
          </button>
        ))}
        <Spiral />
        <Spiral portrait />
      </div>
      <p role="status" className="sr-only">
        {message}
      </p>
      <PaletteActions
        palette={palette}
        isFavorite={isFavorite}
        onToggleFavorite={onToggleFavorite}
        onChange={onChange}
        copy={copy}
        messageFor={messageFor}
      />
    </section>
  );
}
