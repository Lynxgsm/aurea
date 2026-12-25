export function CopyIcon({ done, className }: { done: boolean; className: string }) {
  return (
    <svg
      key={String(done)}
      aria-hidden
      viewBox="0 0 24 24"
      className={`pop fill-none stroke-current stroke-2 opacity-75 transition-[scale,opacity] duration-500 ease-spring group-hover:scale-130 group-hover:opacity-100 group-focus-visible:opacity-100 ${className}`}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {done ? (
        <path d="M4 13l5 5L20 7" />
      ) : (
        <>
          <rect x="9" y="9" width="12" height="12" rx="2.5" />
          <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
        </>
      )}
    </svg>
  );
}
