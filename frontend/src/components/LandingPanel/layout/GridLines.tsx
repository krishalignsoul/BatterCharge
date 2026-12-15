export function GridLines() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 flex justify-center overflow-hidden"
    >
      <div className="relative h-full w-full max-w-7xl">
        <div className="absolute inset-y-0 left-[18%] hidden w-px bg-foreground/[0.07] md:block" />
        <div className="absolute inset-y-0 right-[18%] hidden w-px bg-foreground/[0.07] md:block" />
      </div>
    </div>
  );
}
