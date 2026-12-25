import { type Color, toHex } from "../../lib/color";
import { formatPercent } from "../../lib/format";
import { m } from "../../paraglide/messages";

export const SLIDERS = [
  { key: "h", label: m.slider_hue, max: 359 },
  { key: "s", label: m.slider_saturation, max: 100 },
  { key: "v", label: m.slider_brightness, max: 100 },
  { key: "a", label: m.slider_opacity, max: 100 },
] as const;

type Channel = (typeof SLIDERS)[number];

function track(key: Channel["key"], color: Color) {
  if (key === "h") return "linear-gradient(90deg, red, yellow, lime, cyan, blue, magenta, red)";
  const from = toHex({ ...color, a: 1, [key]: 0 });
  return `linear-gradient(90deg, ${from}, ${toHex({ ...color, a: 1, [key]: 1 })})`;
}

export function Slider({
  slider,
  color,
  onChange,
  compact = false,
}: {
  slider: Channel;
  color: Color;
  onChange: (color: Color) => void;
  compact?: boolean;
}) {
  const { key, label, max } = slider;
  const scale = key === "h" ? 1 : 100;
  const value = Math.min(max, Math.round(color[key] * scale));
  const text = key === "h" ? `${value}°` : formatPercent(value / scale);

  return (
    <label
      className={`grid grow items-center gap-3 text-sm font-semibold ${compact ? "" : "grid-cols-[5rem_1fr_3rem]"}`}
    >
      <span className={compact ? "sr-only" : ""}>{label()}</span>
      <input
        type="range"
        max={max}
        value={value}
        aria-valuetext={text}
        onChange={(event) => onChange({ ...color, [key]: event.target.valueAsNumber / scale })}
        className="slider"
        style={{
          background: key === "a" ? `linear-gradient(90deg, white, ${toHex({ ...color, a: 1 })})` : track(key, color),
        }}
      />
      {!compact && <span className="text-right tabular-nums">{text}</span>}
    </label>
  );
}
