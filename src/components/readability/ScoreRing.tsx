import { formatNumber } from "../../lib/format";

export function ScoreRing({ score }: { score: number }) {
  return (
    <div className="relative size-32 shrink-0">
      <svg aria-hidden viewBox="0 0 100 100" className="size-full -rotate-90">
        <circle cx="50" cy="50" r="45" className="fill-none stroke-ink/12" strokeWidth="8" />
        <circle
          cx="50"
          cy="50"
          r="45"
          pathLength="10"
          strokeDasharray="10"
          strokeDashoffset={10 - score}
          strokeWidth="8"
          className="fill-none stroke-ink transition-[stroke-dashoffset] duration-700 ease-spring"
        />
      </svg>
      <p className="absolute inset-0 flex flex-col items-center justify-center font-bold tabular-nums">
        <span className="text-4xl leading-none tracking-tight">{formatNumber(score)}</span>
        <span className="text-sm text-soft">sur 10</span>
      </p>
    </div>
  );
}
