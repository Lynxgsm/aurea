import { type Color, toHex } from "../../lib/color";

export const SLIDERS = [
  { key: "h", label: "Teinte", max: 359, unit: "°" },
  { key: "s", label: "Saturation", max: 100, unit: " %" },
  { key: "v", label: "Luminosité", max: 100, unit: " %" },
  { key: "a", label: "Opacité", max: 100, unit: " %" },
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
}: {
  slider: Channel;
  color: Color;
  onChange: (color: Color) => void;
}) {
  const { key, label, max, unit } = slider;
  const scale = key === "h" ? 1 : 100;
  const value = Math.min(max, Math.round(color[key] * scale));

  return (
    <label className="grid grow grid-cols-[var(--label,auto)_1fr_3rem] items-center gap-3 text-sm font-semibold">
      {label}
      <input
        type="range"
        max={max}
        value={value}
        aria-valuetext={`${value}${unit}`}
        onChange={(event) => onChange({ ...color, [key]: event.target.valueAsNumber / scale })}
        className="slider"
        style={{
          background: key === "a" ? `linear-gradient(90deg, white, ${toHex({ ...color, a: 1 })})` : track(key, color),
        }}
      />
      <span className="text-right tabular-nums">
        {value}
        {unit}
      </span>
    </label>
  );
}
