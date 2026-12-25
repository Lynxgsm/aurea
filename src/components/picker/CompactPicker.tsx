import type { Color } from "../../lib/color";
import { RandomButton } from "./RandomButton";
import { SLIDERS, Slider } from "./Slider";

/** Replaces the wheel at the bottom of small screens once it has scrolled away. */
export function CompactPicker({ color, onChange }: { color: Color; onChange: (color: Color) => void }) {
  return (
    <div className="pop fixed inset-x-3 bottom-3 z-10 flex items-center gap-4 rounded-xl bg-white p-2.5 shadow-lg shadow-ink/25 lg:hidden">
      <a
        href="#couleur"
        aria-label="Revenir à la roue chromatique"
        className="wheel relative size-11 shrink-0 rounded-full"
      >
        <span className="absolute inset-2 rounded-full border-3 border-white bg-main" />
      </a>
      <Slider slider={SLIDERS[0]} color={color} onChange={onChange} />
      <RandomButton onChange={onChange} className="size-11 shrink-0 p-2.5" />
    </div>
  );
}
