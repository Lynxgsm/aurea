import type { CSSProperties, PointerEvent } from "react";
import type { Color } from "../../lib/color";
import { formatNumber } from "../../lib/format";
import { GOLDEN_ANGLE } from "../../lib/palette";

const onWheel = ({ h, s }: Color): CSSProperties => {
  const angle = (h * Math.PI) / 180;
  return { left: `${50 + 50 * s * Math.sin(angle)}%`, top: `${50 - 50 * s * Math.cos(angle)}%` };
};

export function Wheel({ color, accent, onChange }: { color: Color; accent: Color; onChange: (color: Color) => void }) {
  const pick = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - box.left) / box.width) * 2 - 1;
    const y = ((event.clientY - box.top) / box.height) * 2 - 1;
    const h = ((Math.atan2(x, -y) * 180) / Math.PI + 360) % 360;
    onChange({ ...color, h, s: Math.min(1, Math.hypot(x, y)) });
  };

  return (
    <div
      aria-hidden
      className="relative mx-auto select-none aspect-square w-full max-w-[340px] lg:max-w-[min(340px,40dvh)]"
    >
      <svg aria-hidden viewBox="-60 -60 120 120" className="absolute inset-0 overflow-visible">
        <circle
          r="56"
          fill="none"
          className="stroke-ink"
          strokeWidth="1.2"
          strokeLinecap="round"
          pathLength="360"
          strokeDasharray={`${GOLDEN_ANGLE} 360`}
          transform={`rotate(${accent.h - 90})`}
        />
      </svg>
      {/* biome-ignore lint/a11y/noStaticElementInteractions: the sliders are the keyboard and screen reader equivalent. */}
      <div
        className="wheel group absolute inset-[8.33%] cursor-grab touch-none rounded-full active:cursor-grabbing"
        onPointerDown={(event) => {
          event.currentTarget.setPointerCapture(event.pointerId);
          pick(event);
        }}
        onPointerMove={(event) => event.currentTarget.hasPointerCapture(event.pointerId) && pick(event)}
        onDragStart={(event) => event.preventDefault()}
      >
        <div className="absolute inset-0 rounded-full bg-black" style={{ opacity: 1 - color.v }} />
        <div
          className="absolute size-6 -translate-1/2 rounded-full border-[3px] border-white bg-accent shadow-md transition-[left,top] duration-500 ease-spring"
          style={onWheel(accent)}
        />
        <div
          className="absolute size-10 -translate-1/2 rounded-full border-4 border-white bg-main shadow-lg transition-[scale] duration-400 ease-spring group-hover:scale-110 group-active:scale-130"
          style={onWheel(color)}
        />
      </div>
      <span
        className="absolute -translate-1/2 rounded-full bg-paper px-1.5 text-sm font-semibold whitespace-nowrap"
        style={onWheel({ ...color, h: color.h - GOLDEN_ANGLE / 2, s: 56 / 60 })}
      >
        {formatNumber(GOLDEN_ANGLE)}°
      </span>
    </div>
  );
}
