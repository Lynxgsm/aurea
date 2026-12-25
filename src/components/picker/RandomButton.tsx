import { useState } from "react";
import type { Color } from "../../lib/color";
import { randomReadableColor } from "../../lib/suggestions";

export function RandomButton({ onChange, className }: { onChange: (color: Color) => void; className: string }) {
  const [rolls, setRolls] = useState(0);

  return (
    <button
      type="button"
      aria-label="Couleur aléatoire bien lisible"
      title="Couleur aléatoire bien lisible"
      onClick={() => {
        setRolls(rolls + 1);
        onChange(randomReadableColor());
      }}
      className={`cursor-pointer rounded-xl bg-main text-on-main transition-[scale] duration-400 ease-spring hover:scale-110 active:scale-90 ${className}`}
    >
      <svg
        aria-hidden
        viewBox="0 0 24 24"
        className="size-full fill-current transition-[rotate] duration-700 ease-spring"
        style={{ rotate: `${rolls * 180}deg` }}
      >
        <rect x="2" y="2" width="20" height="20" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        {[
          [7.5, 7.5],
          [16.5, 7.5],
          [12, 12],
          [7.5, 16.5],
          [16.5, 16.5],
        ].map(([cx, cy]) => (
          <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="1.7" />
        ))}
      </svg>
    </button>
  );
}
