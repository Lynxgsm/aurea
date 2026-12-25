export function Backdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-1 overflow-hidden">
      <div className="aurora -top-1/3 -left-1/5 from-main/18" />
      <div className="aurora -right-1/5 -bottom-1/2 from-accent/34 [animation-delay:-9s] [animation-duration:26s]" />
      <div className="aurora -top-1/2 -right-1/6 from-light/50 [animation-delay:-15s] [animation-duration:32s]" />
      <div className="absolute inset-0 bg-veil" />
    </div>
  );
}
