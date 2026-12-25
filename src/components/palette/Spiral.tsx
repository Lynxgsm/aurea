const SPIRAL = "M0 100A100 100 0 0 1 100 0A61.8 61.8 0 0 1 161.8 61.8A38.2 38.2 0 0 1 123.6 100";

export function Spiral({ portrait }: { portrait?: boolean }) {
  return (
    <svg
      aria-hidden
      viewBox={portrait ? "0 0 100 161.8" : "0 0 161.8 100"}
      className={`pointer-events-none absolute inset-0 size-full ${portrait ? "sm:hidden" : "max-sm:hidden"}`}
    >
      <path
        d={SPIRAL}
        pathLength="1"
        transform={portrait ? "matrix(0 1 1 0 0 0)" : undefined}
        className="spiral fill-none stroke-white/55"
        strokeWidth="0.5"
      />
    </svg>
  );
}
