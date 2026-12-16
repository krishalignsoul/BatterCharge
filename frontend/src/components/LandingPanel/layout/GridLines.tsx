export function GridLines() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-y-0 inset-x-8 z-30 mx-auto lg:w-[var(--guide-width)] lg:inset-x-0 hidden border-x border-foreground/[0.07] md:block"
    />
  );
}
